import { action } from '@elgato/streamdeck';
import type { JsonObject } from '@elgato/utils';
import type { AtlasConnection, CommandResult } from '../atlas/connection.ts';
import { t } from '../i18n.ts';
import { controlKey } from '../render/keys.ts';
import { AtlasAction } from './base.ts';
import type { ControlSpec } from './controlSpecs.ts';

/** One action class per control, each with its own manifest UUID. */
export function controlAction(spec: ControlSpec, atlas: AtlasConnection): AtlasAction<JsonObject> {
  @action({ UUID: spec.uuid })
  class Control extends AtlasAction<JsonObject> {
    protected render(): string {
      const look = spec.look(this.atlas.state, this.atlas.moods);
      return controlKey({ ...look, label: t(look.label), link: this.atlas.link });
    }

    protected press(): Promise<CommandResult> {
      return this.atlas.send(typeof spec.command === 'function' ? spec.command(this.atlas.state) : spec.command);
    }
  }
  return new Control(atlas);
}
