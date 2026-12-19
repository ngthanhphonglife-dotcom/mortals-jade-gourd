import Phaser from 'phaser';
import { PALETTE } from '../core/constants';

/**
 * Generates crisp procedural 2.5D ink-wash textures once at boot.
 * Gives the game a cohesive Vietnamese mountain-ink aesthetic with zero external image bloat.
 */
export function registerGameTextures(scene: Phaser.Scene): void {
  const g = scene.add.graphics();

  // 1. Player: Tran Moc (humble dark-green robe + bamboo hat/hair knot + satchel)
  g.clear();
  // Drop shadow
  g.fillStyle(0x000000, 0.35);
  g.fillEllipse(32, 58, 34, 12);
  // Robe skirt
  g.fillStyle(0x28473e, 1);
  g.fillRoundedRect(18, 30, 28, 26, 8);
  g.lineStyle(2, 0x0d1614, 1);
  g.strokeRoundedRect(18, 30, 28, 26, 8);
  // Inner sash & belt
  g.fillStyle(0xd8b45c, 1);
  g.fillRect(19, 39, 26, 4);
  g.fillStyle(0x52e0a8, 1);
  g.fillCircle(23, 45, 4); // Moss-jade gourd dangling on waist!
  // Shoulders / sleeves
  g.fillStyle(0x366053, 1);
  g.fillRoundedRect(13, 28, 38, 15, 7);
  g.lineStyle(2, 0x0d1614, 1);
  g.strokeRoundedRect(13, 28, 38, 15, 7);
  // Head
  g.fillStyle(0xe8c9a8, 1);
  g.fillCircle(32, 20, 11);
  g.lineStyle(2, 0x0d1614, 1);
  g.strokeCircle(32, 20, 11);
  // Eyes
  g.fillStyle(0x141816, 1);
  g.fillCircle(28, 21, 1.8);
  g.fillCircle(36, 21, 1.8);
  // Hair & topknot
  g.fillStyle(0x19201e, 1);
  g.fillEllipse(32, 13, 22, 11);
  g.fillCircle(32, 7, 5);
  g.fillStyle(0xd8b45c, 1);
  g.fillRect(26, 9, 12, 2); // wooden hairpin
  g.generateTexture('player', 64, 66);

  // 2. Iron Echo (Hắc Thiết — silent iron-skinned puppet companion)
  g.clear();
  g.fillStyle(0x000000, 0.38);
  g.fillEllipse(32, 58, 38, 14);
  g.fillStyle(0x383e42, 1);
  g.fillRoundedRect(14, 24, 36, 32, 8);
  g.lineStyle(2.5, 0x0f1417, 1);
  g.strokeRoundedRect(14, 24, 36, 32, 8);
  g.fillStyle(0x636c70, 1);
  g.fillRoundedRect(10, 26, 44, 14, 6);
  g.fillStyle(0x636c70, 1);
  g.fillCircle(32, 17, 11);
  g.lineStyle(2, 0x0f1417, 1);
  g.strokeCircle(32, 17, 11);
  // Glowing amber talisman seal on forehead
  g.fillStyle(0xf7dc88, 1);
  g.fillRect(29, 10, 6, 8);
  g.fillStyle(0x52e0a8, 1);
  g.fillRect(26, 17, 4, 2);
  g.fillRect(34, 17, 4, 2);
  g.generateTexture('companion', 64, 66);

  // 3. NPC: Vo Phi Vu (warrior in crimson scarf)
  g.clear();
  g.fillStyle(0x000000, 0.32);
  g.fillEllipse(32, 58, 32, 12);
  g.fillStyle(0x2a2f38, 1);
  g.fillRoundedRect(17, 29, 30, 26, 7);
  g.fillStyle(0xb93832, 1);
  g.fillRect(16, 29, 32, 7); // crimson scarf
  g.fillStyle(0xe8c9a8, 1);
  g.fillCircle(32, 20, 11);
  g.fillStyle(0x1b1e22, 1);
  g.fillEllipse(32, 13, 21, 10);
  g.fillStyle(0x141816, 1);
  g.fillCircle(28, 21, 1.7);
  g.fillCircle(36, 21, 1.7);
  g.generateTexture('npc_vo', 64, 66);

  // 4. NPC: Le Thiet (sturdy ally in ochre tunic)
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
  g.fillStyle(0x141816, 1);
  g.fillCircle(28, 21, 1.7);
  g.fillCircle(36, 21, 1.7);
  g.generateTexture('npc_le', 64, 66);

  // 5. Boss 1: Physician Mac Sau (sinister purple/black scholar robes + white beard)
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
  g.fillStyle(0xece9e2, 1); // goatee
  g.fillTriangle(37, 30, 51, 30, 44, 45);
  g.fillStyle(0xc28eff, 1); // glowing eyes
  g.fillCircle(39, 24, 2.5);
  g.fillCircle(49, 24, 2.5);
  g.fillStyle(0x1d1626, 1); // scholar cap
  g.fillRect(30, 8, 28, 11);
  g.generateTexture('boss_macsau', 88, 92);

  // 6. Boss 2: Golden-Bell Envoy (gleaming golden cultivator + hat)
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
  // Conical bamboo-gold hat
  g.fillStyle(0xd8b45c, 1);
  g.fillTriangle(14, 18, 74, 18, 44, 2);
  g.lineStyle(2, 0x45310b, 1);
  g.strokeTriangle(14, 18, 74, 18, 44, 2);
  g.generateTexture('boss_kimquang', 88, 92);

  // 7. Prologue Boss: Abyssal Sea-Beast (huge jade-blue horned serpent head)
  g.clear();
  g.fillStyle(0x000000, 0.45);
  g.fillEllipse(68, 114, 108, 28);
  g.fillStyle(0x164a57, 1);
  g.fillEllipse(68, 66, 98, 74);
  g.lineStyle(3.5, 0x081e24, 1);
  g.strokeEllipse(68, 66, 98, 74);
  // Scales ridge
  g.fillStyle(0x288496, 1);
  g.fillEllipse(68, 56, 68, 46);
  // Horns
  g.fillStyle(0xd8b45c, 1);
  g.fillTriangle(32, 38, 46, 38, 24, 6);
  g.fillTriangle(104, 38, 90, 38, 112, 6);
  // Glowing eyes
  g.fillStyle(0xef5a4d, 1);
  g.fillCircle(48, 64, 7);
  g.fillCircle(88, 64, 7);
  g.fillStyle(0xffd27a, 1);
  g.fillCircle(48, 64, 3);
  g.fillCircle(88, 64, 3);
  // Fang mouth
  g.fillStyle(0x071519, 1);
  g.fillEllipse(68, 86, 44, 16);
  g.fillStyle(0xf4eedc, 1);
  g.fillTriangle(52, 80, 58, 80, 55, 92);
  g.fillTriangle(78, 80, 84, 80, 81, 92);
  g.generateTexture('boss_seabeast', 136, 128);

  // 8. Spirit Herb (glowing jade lotus-leaf herb)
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

  // 9. Bamboo Cluster prop
  g.clear();
  g.fillStyle(0x000000, 0.28);
  g.fillEllipse(32, 74, 48, 14);
  g.fillStyle(0x2e5938, 1);
  g.fillRect(18, 14, 7, 60);
  g.fillStyle(0x3f7849, 1);
  g.fillRect(30, 6, 8, 68);
  g.fillStyle(0x25492e, 1);
  g.fillRect(42, 20, 6, 54);
  // Leaves
  g.fillStyle(0x4e945a, 0.92);
  g.fillEllipse(22, 18, 28, 12);
  g.fillEllipse(36, 10, 32, 14);
  g.fillEllipse(44, 26, 26, 11);
  g.generateTexture('bamboo', 64, 84);

  // 10. Pavilion Gate / Portal
  g.clear();
  g.fillStyle(0x1f2826, 0.9);
  g.fillRoundedRect(8, 20, 96, 76, 10);
  g.fillStyle(0x5b2824, 1); // curved tile roof
  g.fillTriangle(0, 28, 112, 28, 56, 2);
  g.lineStyle(3, 0xd8b45c, 1);
  g.strokeRect(18, 28, 76, 66);
  g.fillStyle(0x52e0a8, 0.26);
  g.fillRect(22, 32, 68, 60);
  g.generateTexture('pavilion', 112, 96);

  // 11. Slash / Projectile / Orb particles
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
  g.fillStyle(0xffffff, 1);
  g.fillCircle(6, 6, 5);
  g.generateTexture('dot', 12, 12);

  g.destroy();
}
