import type { Component } from 'solid-js';
import type { SamplePlayer } from '@kidlib/web-audio';
import { Recorder } from './Recorder';
import type { LoadTake } from './createSampleRecorder';

/** Record button, threshold and input source selection. */
const RecordControls: Component<{ player: SamplePlayer | null; loadTake: LoadTake }> = (props) => (
  <fieldset id="record-group" class="control-group record-group">
    <legend class="expandable-legend">Record</legend>
    <div class="expandable-content flex-col">
      <Recorder player={props.player} loadTake={props.loadTake} />
    </div>
  </fieldset>
);

export default RecordControls;
