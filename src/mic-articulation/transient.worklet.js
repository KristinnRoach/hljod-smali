/* global AudioWorkletProcessor, registerProcessor, sampleRate */

// Control signal only. Report level in dBFS and attack strength in [0, 1].
class TransientDetector extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.settings = options.processorOptions;
    this.port.onmessage = ({ data }) => {
      this.settings = data;
    };
    this.windowSize = Math.round(sampleRate * 0.005);
    this.frames = 0;
    this.energy = 0;
    this.baseline = 0;
    this.ready = true;
    this.elapsed = Infinity;
    this.peak = 0;
    this.windows = 0;
  }

  process(inputs) {
    const samples = inputs[0][0];
    if (!samples) return false;
    for (let i = 0; i < samples.length; i++) {
      this.energy += samples[i] ** 2;
      if (++this.frames < this.windowSize) continue;
      const rms = Math.sqrt(this.energy / this.frames);
      this.frames = this.energy = 0;
      this.measure(rms);
    }
    return true;
  }

  measure(rms) {
    const { threshold, retrigger } = this.settings;
    const floor = 10 ** (threshold / 20);
    // Compare each 5 ms window to the preceding ~50 ms. Re-arm on a
    // valley so a sustained loud rub doesn't turn into a metronome.
    this.elapsed += 5;
    if (rms < Math.max(floor * 0.7, this.baseline * 1.15)) this.ready = true;
    const attack = this.ready && rms > Math.max(floor, this.baseline * 1.8);
    this.baseline += (rms - this.baseline) * 0.1;
    this.peak = Math.max(this.peak, rms);
    this.windows++;
    if (attack) this.ready = false;
    if (attack && this.elapsed >= retrigger) {
      this.elapsed = 0;
      const level = 20 * Math.log10(rms);
      this.port.postMessage({ level, strength: Math.min(1, (level - threshold) / 30) });
    } else if (this.windows >= 6) {
      this.port.postMessage({ level: 20 * Math.log10(Math.max(0.0001, this.peak)) });
    }
    if (this.windows >= 6) {
      this.windows = this.peak = 0;
    }
  }
}

registerProcessor('mic-transient', TransientDetector);
