import * as Phaser from "phaser";
import { FRAME_HEIGHT, makeAnims, type Direction } from "../config/animations";
import { EMOTE_SHEET_KEY, EMOTE_ANIMS, STATUS_EMOTE_MAP } from "../config/emotes";
import { buildSpriteFrames } from "../utils/MapHelpers";
import type { AgentStatus } from "@/types/state";

const EMOTE_Y_OFFSET = 0.7;

export class AgentWorker {
  sprite: Phaser.GameObjects.Sprite;
  readonly seatId: string;
  readonly spriteKey: string;

  private scene: Phaser.Scene;
  private nameTag: Phaser.GameObjects.Text;
  private statusDot: Phaser.GameObjects.Arc;
  private emoteSprite: Phaser.GameObjects.Sprite | null = null;
  private currentEmoteKey: string | null = null;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    spriteKey: string,
    seatId: string,
    agentName: string,
    agentIcon: string,
    facing: Direction = "down",
  ) {
    this.scene = scene;
    this.seatId = seatId;
    this.spriteKey = spriteKey;

    this.ensureAnims(scene, spriteKey);

    this.sprite = scene.add.sprite(x, y, spriteKey, 0);
    this.sprite.setDepth(5);
    this.sprite.anims.play(`${spriteKey}:idle-${facing}`);

    const nameY = y + FRAME_HEIGHT / 2 + 2;
    this.nameTag = scene.add
      .text(x, nameY, `${agentIcon} ${agentName}`, {
        fontFamily: '"ArkPixel", "Press Start 2P", monospace',
        fontSize: "8px",
        color: "#e0e0e0",
        backgroundColor: "rgba(0,0,0,0.7)",
        padding: { x: 4, y: 2 },
        align: "center",
      })
      .setOrigin(0.5, 0)
      .setDepth(20);

    this.statusDot = scene.add.circle(
      x - this.nameTag.width / 2 - 6,
      nameY + 4,
      3,
      0x888888,
    );
    this.statusDot.setDepth(20);

    this.initEmoteSprite();
  }

  private ensureAnims(scene: Phaser.Scene, spriteKey: string) {
    if (scene.anims.exists(`${spriteKey}:idle-down`)) return;
    buildSpriteFrames(scene, spriteKey);

    const idleAnims = makeAnims(spriteKey, "idle", 1, 8);
    const walkAnims = makeAnims(spriteKey, "walk", 2, 10);
    for (const anim of [...idleAnims, ...walkAnims]) {
      const frames: Phaser.Types.Animations.AnimationFrame[] = [];
      for (let i = anim.start; i <= anim.end; i++) {
        frames.push({ key: spriteKey, frame: i });
      }
      scene.anims.create({
        key: anim.key,
        frames,
        frameRate: anim.frameRate,
        repeat: anim.repeat,
      });
    }
  }

  private initEmoteSprite() {
    if (!this.scene.textures.exists(EMOTE_SHEET_KEY)) return;

    this.emoteSprite = this.scene.add.sprite(
      this.sprite.x,
      this.sprite.y - FRAME_HEIGHT * EMOTE_Y_OFFSET,
      EMOTE_SHEET_KEY,
      0,
    );
    this.emoteSprite.setDepth(22);
    this.emoteSprite.setVisible(false);

    for (const def of EMOTE_ANIMS) {
      if (this.scene.anims.exists(def.key)) continue;
      const frames = def.frames.map((f) => ({ key: EMOTE_SHEET_KEY, frame: f }));
      this.scene.anims.create({
        key: def.key,
        frames,
        frameRate: def.frameRate,
        repeat: def.repeat,
      });
    }
  }

  setStatus(status: AgentStatus) {
    const colors: Record<AgentStatus, number> = {
      idle: 0x888888,
      working: 0xfacc15,
      delivering: 0x3b82f6,
      done: 0x22c55e,
      checkpoint: 0xf59e0b,
    };
    this.statusDot.setFillStyle(colors[status] ?? 0x888888);

    const emoteKey = STATUS_EMOTE_MAP[status];
    if (emoteKey) {
      this.showEmote(emoteKey);
    } else {
      this.hideEmote();
    }
  }

  showEmote(emoteKey: string) {
    if (!this.emoteSprite) return;
    if (this.currentEmoteKey === emoteKey) return;

    this.emoteSprite.removeAllListeners("animationcomplete");
    this.currentEmoteKey = emoteKey;
    this.emoteSprite.setVisible(true);
    this.emoteSprite.play(emoteKey);

    const anim = EMOTE_ANIMS.find((a) => a.key === emoteKey);
    if (anim && anim.repeat >= 0) {
      this.emoteSprite.once("animationcomplete", () => {
        if (!this.emoteSprite) return;
        this.emoteSprite.setVisible(false);
        this.currentEmoteKey = null;
      });
    }
  }

  hideEmote() {
    if (!this.emoteSprite) return;
    this.emoteSprite.removeAllListeners("animationcomplete");
    this.emoteSprite.setVisible(false);
    this.emoteSprite.stop();
    this.currentEmoteKey = null;
  }

  destroy() {
    if (this.emoteSprite) {
      this.emoteSprite.removeAllListeners();
      this.emoteSprite.destroy();
      this.emoteSprite = null;
    }
    this.sprite.destroy();
    this.nameTag.destroy();
    this.statusDot.destroy();
  }
}
