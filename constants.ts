
import { Character, Hole, Club } from './types';

export const CHARACTERS: Character[] = [
  {
    id: 'hong',
    name: '洪七公',
    title: '北丐 - 大力开球手',
    description: '降龙十八掌，刚猛第一。开球距离增加20%。',
    ability: 'Power Drive',
    stats: { power: 1.2, accuracy: 0.8, spin: 0.9, putting: 1.0 },
    color: '#D97706'
  },
  {
    id: 'yang',
    name: '杨过',
    title: '西狂 - 高抛球高手',
    description: '黯然销魂掌。球路极高，落地后几乎不滚动。',
    ability: 'High Arc',
    stats: { power: 1.0, accuracy: 0.9, spin: 1.4, putting: 1.0 },
    color: '#4B5563'
  },
  {
    id: 'guo',
    name: '郭靖',
    title: '北侠 - 直线球手',
    description: '为人正直淳朴。击球几乎没有偏角偏差。',
    ability: 'Straight Shot',
    stats: { power: 1.0, accuracy: 1.3, spin: 1.0, putting: 1.0 },
    color: '#059669'
  },
  {
    id: 'long',
    name: '小龙女',
    title: '古墓传人 - 远距离推球手',
    description: '玉女心经。果岭推杆极其精准，无视斜率影响。',
    ability: 'Elite Putting',
    stats: { power: 0.9, accuracy: 1.1, spin: 1.0, putting: 1.5 },
    color: '#FFFFFF'
  },
  {
    id: 'huang',
    name: '黄蓉',
    title: '丐帮帮主 - 切球大师',
    description: '聪明伶俐。短距离切球落点极准。',
    ability: 'Chip Master',
    stats: { power: 0.9, accuracy: 1.2, spin: 1.3, putting: 1.1 },
    color: '#DB2777'
  }
];

export const HOLES: Hole[] = [
  { id: 1, par: 3, distance: 240, greenSpeed: 7.5 },
  { id: 2, par: 4, distance: 460, greenSpeed: 9.5 },
  { id: 3, par: 5, distance: 680, greenSpeed: 10.5 }
];

export const CLUBS: Club[] = [
  { id: '1W', name: '1号木 (Driver)', range: 280, loft: 10, enabled: true },
  { id: '3W', name: '3号木 (Wood)', range: 240, loft: 15, enabled: true },
  { id: '5I', name: '5号铁 (Iron)', range: 190, loft: 25, enabled: true },
  { id: '7I', name: '7号铁 (Iron)', range: 160, loft: 35, enabled: true },
  { id: 'PW', name: '劈起杆 (PW)', range: 120, loft: 45, enabled: true },
  { id: 'SW', name: '沙坑杆 (SW)', range: 80, loft: 55, enabled: true },
  { id: 'PT', name: '推杆 (Putter)', range: 40, loft: 0, enabled: true },
];
