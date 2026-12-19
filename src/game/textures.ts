import Phaser from 'phaser';
import { PALETTE } from '../core/constants';

/**
 * Generates crisp procedural 2.5D ink-wash textures for all 10 chapters (Ep 1–205).
 */
export function registerGameTextures(scene: Phaser.Scene): void {
  if (scene.textures.exists('player')) return;
  const g = scene.add.graphics();

  // 1. Player: Tran Moc
  g.clear();
  g.fillStyle(0x000000, 0.35);
  g.fillEllipse(32, 58, 34, 12);
  g.fillStyle(0x28473e, 1);
  g.fillRoundedRect(18, 30, 28, 26, 8);
  g.lineStyle(2, 0x0d1614, 1);
  g.strokeRoundedRect(18, 30, 28, 26, 8);
  g.fillStyle(0xd8b45c, 1);
  g.fillRect(19, 39, 26, 4);
  g.fillStyle(0x52e0a8, 1);
  g.fillCircle(23, 45, 4);
  g.fillStyle(0x366053, 1);
  g.fillRoundedRect(13, 28, 38, 15, 7);
  g.lineStyle(2, 0x0d1614, 1);
  g.strokeRoundedRect(13, 28, 38, 15, 7);
  g.fillStyle(0xe8c9a8, 1);
  g.fillCircle(32, 20, 11);
  g.lineStyle(2, 0x0d1614, 1);
  g.strokeCircle(32, 20, 11);
  g.fillStyle(0x141816, 1);
  g.fillCircle(28, 21, 1.8);
  g.fillCircle(36, 21, 1.8);
  g.fillStyle(0x19201e, 1);
  g.fillEllipse(32, 13, 22, 11);
  g.fillCircle(32, 7, 5);
  g.fillStyle(0xd8b45c, 1);
  g.fillRect(26, 9, 12, 2);
  g.generateTexture('player', 64, 66);

  // 2. Iron Echo puppet
  g.clear();
  g.fillStyle(0x000000, 0.38);
  g.fillEllipse(32, 58, 38, 14);
  g.fillStyle(0x383e42, 1);
  g.fillRoundedRect(14, 24, 36, 32, 8);
  g.lineStyle(2.5, 0x0f1417, 1);
  g.strokeRoundedRect(14, 24, 36, 32, 8);
  g.fillStyle(0x636c70, 1);
  g.fillRoundedRect(10, 26, 44, 14, 6);
  g.fillCircle(32, 17, 11);
  g.lineStyle(2, 0x0f1417, 1);
  g.strokeCircle(32, 17, 11);
  g.fillStyle(0xf7dc88, 1);
  g.fillRect(29, 10, 6, 8);
  g.fillStyle(0x52e0a8, 1);
  g.fillRect(26, 17, 4, 2);
  g.fillRect(34, 17, 4, 2);
  g.generateTexture('companion', 64, 66);

  // 3. Silver Moon-Fox Spirit (Ch.9+)
  g.clear();
  g.fillStyle(0xc8ecff, 0.25);
  g.fillCircle(24, 24, 22);
  g.fillStyle(0xe8f4ff, 1);
  g.fillEllipse(24, 26, 26, 18);
  g.fillTriangle(12, 20, 18, 8, 22, 20);
  g.fillTriangle(26, 20, 30, 8, 36, 20);
  g.fillEllipse(36, 30, 18, 10);
  g.fillStyle(0x52e0a8, 1);
  g.fillCircle(19, 24, 2.2);
  g.fillCircle(27, 24, 2.2);
  g.generateTexture('moon_fox', 48, 48);

  // 4. NPCs
  g.clear();
  g.fillStyle(0x000000, 0.32);
  g.fillEllipse(32, 58, 32, 12);
  g.fillStyle(0x2a2f38, 1);
  g.fillRoundedRect(17, 29, 30, 26, 7);
  g.fillStyle(0xb93832, 1);
  g.fillRect(16, 29, 32, 7);
  g.fillStyle(0xe8c9a8, 1);
  g.fillCircle(32, 20, 11);
  g.fillStyle(0x1b1e22, 1);
  g.fillEllipse(32, 13, 21, 10);
  g.fillCircle(28, 21, 1.7);
  g.fillCircle(36, 21, 1.7);
  g.generateTexture('npc_vo', 64, 66);

  g.clear();
  g.fillStyle(0x000000, 0.32);
  g.fillEllipse(32, 58, 34, 12);
  g.fillStyle(0x5c4a34, 1);
  g.fillRoundedRect(16, 28, 32, 28, 8);
  g.fillStyle(0xd8b45c, 1);
  g.fillRect(17, 40, 30, 4);
  g.fillStyle(0xe5c3a0, 1);
  g.fillCircle(32, 20, 11);
  g.fillStyle(0x241d17, 1);
  g.fillEllipse(32, 13, 22, 10);
  g.fillCircle(28, 21, 1.7);
  g.fillCircle(36, 21, 1.7);
  g.generateTexture('npc_le', 64, 66);

  // Allied cultivator (Crimson-Net / Sanctum / War)
  g.clear();
  g.fillStyle(0x000000, 0.3);
  g.fillEllipse(24, 46, 28, 10);
  g.fillStyle(0x2d6978, 1);
  g.fillRoundedRect(12, 22, 24, 24, 6);
  g.fillStyle(0xf4eedc, 1);
  g.fillRect(14, 30, 20, 3);
  g.fillStyle(0xe6c7a3, 1);
  g.fillCircle(24, 15, 8);
  g.fillStyle(0x1b2226, 1);
  g.fillEllipse(24, 9, 16, 8);
  g.generateTexture('ally', 48, 52);

  // Enemy cultivator / minion
  g.clear();
  g.fillStyle(0x000000, 0.34);
  g.fillEllipse(24, 46, 28, 10);
  g.fillStyle(0x6e242a, 1);
  g.fillRoundedRect(12, 22, 24, 24, 6);
  g.fillStyle(0x240b0e, 1);
  g.fillRect(14, 30, 20, 3);
  g.fillStyle(0xc8a998, 1);
  g.fillCircle(24, 15, 8);
  g.fillStyle(0xef5a4d, 1);
  g.fillCircle(21, 15, 1.8);
  g.fillCircle(27, 15, 1.8);
  g.generateTexture('enemy_cult', 48, 52);

  // Boss 1: Mac Sau
  g.clear();
  g.fillStyle(0x000000, 0.42);
  g.fillEllipse(44, 82, 54, 18);
  g.fillStyle(0x2c1b3b, 1);
  g.fillRoundedRect(20, 36, 48, 44, 10);
  g.lineStyle(2.5, 0x0b0710, 1);
  g.strokeRoundedRect(20, 36, 48, 44, 10);
  g.fillStyle(0x7c50b8, 1);
  g.fillRect(22, 46, 44, 5);
  g.fillStyle(0x442a59, 1);
  g.fillRoundedRect(12, 34, 64, 19, 8);
  g.fillStyle(0xd7c8b8, 1);
  g.fillCircle(44, 24, 14);
  g.fillStyle(0xece9e2, 1);
  g.fillTriangle(37, 30, 51, 30, 44, 45);
  g.fillStyle(0xc28eff, 1);
  g.fillCircle(39, 24, 2.5);
  g.fillCircle(49, 24, 2.5);
  g.fillStyle(0x1d1626, 1);
  g.fillRect(30, 8, 28, 11);
  g.generateTexture('boss_macsau', 88, 92);

  // Boss 2: Golden-Bell Envoy
  g.clear();
  g.fillStyle(0x000000, 0.42);
  g.fillEllipse(44, 82, 54, 18);
  g.fillStyle(0x9a7528, 1);
  g.fillRoundedRect(20, 36, 48, 44, 10);
  g.lineStyle(2.5, 0x2c2008, 1);
  g.strokeRoundedRect(20, 36, 48, 44, 10);
  g.fillStyle(0xf7dc88, 1);
  g.fillRoundedRect(12, 34, 64, 18, 8);
  g.fillStyle(0xe6c7a3, 1);
  g.fillCircle(44, 24, 13);
  g.fillStyle(0x3a2a12, 1);
  g.fillCircle(39, 24, 2.2);
  g.fillCircle(49, 24, 2.2);
  g.fillStyle(0xd8b45c, 1);
  g.fillTriangle(14, 18, 74, 18, 44, 2);
  g.lineStyle(2, 0x45310b, 1);
  g.strokeTriangle(14, 18, 74, 18, 44, 2);
  g.generateTexture('boss_kimquang', 88, 92);

  // Boss: Abyssal Sea-Beast
  g.clear();
  g.fillStyle(0x000000, 0.45);
  g.fillEllipse(68, 114, 108, 28);
  g.fillStyle(0x164a57, 1);
  g.fillEllipse(68, 66, 98, 74);
  g.lineStyle(3.5, 0x081e24, 1);
  g.strokeEllipse(68, 66, 98, 74);
  g.fillStyle(0x288496, 1);
  g.fillEllipse(68, 56, 68, 46);
  g.fillStyle(0xd8b45c, 1);
  g.fillTriangle(32, 38, 46, 38, 24, 6);
  g.fillTriangle(104, 38, 90, 38, 112, 6);
  g.fillStyle(0xef5a4d, 1);
  g.fillCircle(48, 64, 7);
  g.fillCircle(88, 64, 7);
  g.fillStyle(0xffd27a, 1);
  g.fillCircle(48, 64, 3);
  g.fillCircle(88, 64, 3);
  g.fillStyle(0x071519, 1);
  g.fillEllipse(68, 86, 44, 16);
  g.fillStyle(0xf4eedc, 1);
  g.fillTriangle(52, 80, 58, 80, 55, 92);
  g.fillTriangle(78, 80, 84, 80, 81, 92);
  g.generateTexture('boss_seabeast', 136, 128);

  // Boss: Blood Spider (Ch.4)
  g.clear();
  g.lineStyle(5, 0x5c181d, 1);
  for (let i = -1; i <= 1; i++) {
    g.lineBetween(48, 46, 10, 22 + i * 24 + 22);
    g.lineBetween(48, 46, 86, 22 + i * 24 + 22);
  }
  g.fillStyle(0x8f242c, 1);
  g.fillEllipse(48, 48, 56, 44);
  g.fillStyle(0x3a0f14, 1);
  g.fillEllipse(48, 44, 30, 24);
  g.fillStyle(0xf7dc88, 1);
  g.fillCircle(38, 40, 4);
  g.fillCircle(58, 40, 4);
  g.fillCircle(48, 34, 3);
  g.generateTexture('boss_spider', 96, 92);

  // Boss: Wind-Demon (Ch.8)
  g.clear();
  g.fillStyle(0x000000, 0.38);
  g.fillEllipse(48, 84, 60, 18);
  g.fillStyle(0x286b64, 1);
  g.fillTriangle(6, 54, 48, 28, 32, 72);
  g.fillTriangle(90, 54, 48, 28, 64, 72);
  g.fillStyle(0x1f4042, 1);
  g.fillRoundedRect(26, 24, 44, 52, 12);
  g.fillStyle(0x7bf5d8, 1);
  g.fillCircle(40, 34, 4);
  g.fillCircle(56, 34, 4);
  g.fillStyle(0xd8b45c, 1);
  g.fillTriangle(32, 24, 40, 24, 24, 6);
  g.fillTriangle(64, 24, 56, 24, 72, 6);
  g.generateTexture('boss_wind', 96, 96);

  // Boss: Yin-Corpse Lord (Ch.10)
  g.clear();
  g.fillStyle(0x000000, 0.45);
  g.fillEllipse(48, 86, 56, 18);
  g.fillStyle(0x4a161b, 1);
  g.fillRoundedRect(18, 28, 60, 56, 12);
  g.lineStyle(3, 0xef5a4d, 0.9);
  g.strokeRoundedRect(18, 28, 60, 56, 12);
  g.fillStyle(0x8c7036, 1);
  g.fillRoundedRect(24, 12, 48, 28, 8);
  g.fillStyle(0xef5a4d, 1);
  g.fillCircle(40, 26, 4.5);
  g.fillCircle(56, 26, 4.5);
  g.generateTexture('boss_corpse', 96, 98);

  // Array Pillar (Siege & Crimson-Net)
  g.clear();
  g.fillStyle(0x000000, 0.35);
  g.fillEllipse(26, 70, 44, 14);
  g.fillStyle(0x4b403c, 1);
  g.fillRoundedRect(12, 16, 28, 54, 6);
  g.lineStyle(2.5, 0xef5a4d, 0.95);
  g.strokeRoundedRect(12, 16, 28, 54, 6);
  g.fillStyle(0xef5a4d, 1);
  g.fillCircle(26, 14, 10);
  g.fillStyle(0xffd27a, 1);
  g.fillCircle(26, 14, 4);
  g.generateTexture('pillar', 52, 80);

  // Foundation Core pickup
  g.clear();
  g.fillStyle(0xef5a4d, 0.3);
  g.fillCircle(22, 22, 20);
  g.fillStyle(0xef5a4d, 1);
  g.fillCircle(22, 22, 11);
  g.fillStyle(0xffd27a, 1);
  g.fillCircle(19, 19, 4);
  g.generateTexture('core_item', 44, 44);

  // Spirit Herb
  g.clear();
  g.fillStyle(PALETTE.jadeGlow, 0.25);
  g.fillCircle(22, 22, 20);
  g.fillStyle(0x2a7d56, 1);
  g.fillEllipse(14, 26, 18, 9);
  g.fillEllipse(30, 26, 18, 9);
  g.fillStyle(0x52e0a8, 1);
  g.fillEllipse(22, 18, 11, 20);
  g.fillStyle(0xf7dc88, 1);
  g.fillCircle(22, 14, 4);
  g.generateTexture('herb', 44, 44);

  // Bamboo cluster
  g.clear();
  g.fillStyle(0x000000, 0.28);
  g.fillEllipse(32, 74, 48, 14);
  g.fillStyle(0x2e5938, 1);
  g.fillRect(18, 14, 7, 60);
  g.fillStyle(0x3f7849, 1);
  g.fillRect(30, 6, 8, 68);
  g.fillStyle(0x25492e, 1);
  g.fillRect(42, 20, 6, 54);
  g.fillStyle(0x4e945a, 0.92);
  g.fillEllipse(22, 18, 28, 12);
  g.fillEllipse(36, 10, 32, 14);
  g.fillEllipse(44, 26, 26, 11);
  g.generateTexture('bamboo', 64, 84);

  // Pavilion
  g.clear();
  g.fillStyle(0x1f2826, 0.9);
  g.fillRoundedRect(8, 20, 96, 76, 10);
  g.fillStyle(0x5b2824, 1);
  g.fillTriangle(0, 28, 112, 28, 56, 2);
  g.lineStyle(3, 0xd8b45c, 1);
  g.strokeRect(18, 28, 76, 66);
  g.fillStyle(0x52e0a8, 0.26);
  g.fillRect(22, 32, 68, 60);
  g.generateTexture('pavilion', 112, 96);

  // Orbiting jade sword blade & swarm beetle
  g.clear();
  g.fillStyle(0x52e0a8, 1);
  g.fillTriangle(2, 6, 26, 6, 30, 9);
  g.fillTriangle(2, 12, 26, 12, 30, 9);
  g.fillStyle(0xffffff, 0.9);
  g.fillRect(4, 8, 20, 2);
  g.generateTexture('sword_blade', 32, 18);

  g.clear();
  g.fillStyle(0xf7dc88, 1);
  g.fillEllipse(9, 9, 14, 10);
  g.fillStyle(0xb98924, 1);
  g.fillCircle(13, 9, 3);
  g.generateTexture('beetle', 18, 18);

  // Projectiles
  g.clear();
  g.fillStyle(0x52e0a8, 1);
  g.fillEllipse(16, 8, 30, 10);
  g.fillStyle(0xffffff, 0.9);
  g.fillEllipse(16, 8, 18, 4);
  g.generateTexture('bolt_jade', 32, 16);

  g.clear();
  g.fillStyle(0xf7dc88, 1);
  g.fillCircle(14, 14, 12);
  g.fillStyle(0xef5a4d, 1);
  g.fillCircle(14, 14, 7);
  g.fillStyle(0xffffff, 1);
  g.fillCircle(14, 14, 3);
  g.generateTexture('bolt_tali', 28, 28);

  g.clear();
  g.fillStyle(0xc28eff, 1);
  g.fillCircle(12, 12, 10);
  g.fillStyle(0xffffff, 0.85);
  g.fillCircle(12, 12, 4);
  g.generateTexture('bolt_poison', 24, 24);

  g.clear();
  g.fillStyle(0xf7dc88, 1);
  g.fillCircle(10, 10, 9);
  g.fillStyle(0xe6843c, 1);
  g.fillCircle(10, 10, 5);
  g.generateTexture('bolt_gold', 20, 20);

  g.clear();
  g.fillStyle(0x7bd1e6, 1);
  g.fillCircle(9, 9, 8);
  g.fillStyle(0xffffff, 0.95);
  g.fillCircle(9, 9, 3.5);
  g.generateTexture('bolt_moon', 18, 18);

  g.destroy();
}
