import fatimaAvatar from '../assets/fatima.png';
import thomasAvatar from '../assets/explore-avatar-1.png';
import inesAvatar from '../assets/explore-avatar-2.png';
import defaultAvatar from '../assets/avatar-1.png';
import { getUserProfile, getUserProfiles } from './userProfiles';

export const profiles = [
  {
    id: 'fatima',
    name: 'Fatima',
    location: 'Laayoune, Morocco',
    avatar: fatimaAvatar,
    about:
      'J’aide les personnes à prendre confiance en anglais avec des conversations simples et concrètes. En retour, j’aimerais apprendre à programmer et construire mes premiers projets.',
    offered: ['Anglais conversationnel', 'Anglais professionnel'],
    wanted: ['Développement Java', 'Python'],
    availability: 'Disponible pour échanger',
    category: 'Langues',
    title: 'Anglais conversationnel',
    description: 'Échangez en anglais avec aisance, à partir de situations du quotidien.',
    wants: 'Développement Java',
  },
  {
    id: 'thomas',
    name: 'Mohammed',
    location: 'Rabat, Morocco',
    avatar: thomasAvatar,
    about:
      'Je développe des applications Java et j’aime transmettre les bases à travers des exercices pratiques. J’aimerais améliorer mon anglais lors de conversations régulières.',
    offered: ['Développement Java', 'Algorithmique'],
    wanted: ['Anglais conversationnel', 'Anglais professionnel'],
    availability: 'Disponible pour échanger',
    category: 'Technologie',
    title: 'Développement Java',
    description: 'Apprenez les bases de Java en construisant un petit projet ensemble.',
    wants: 'Anglais conversationnel',
  },
  {
    id: 'ines',
    name: 'Malak',
    location: 'Casablanca, Morocco',
    avatar: inesAvatar,
    about:
      'Je conçois des interfaces sur Figma et j’aime accompagner les débutants dans leurs premiers projets. J’aimerais aussi progresser en anglais conversationnel.',
    offered: ['Design sur Figma', 'Maquettes UI'],
    wanted: ['Anglais conversationnel', 'Anglais professionnel'],
    availability: 'Disponible pour échanger',
    category: 'Créativité',
    title: 'Design sur Figma',
    description: 'Créez vos premières interfaces et apprenez à structurer vos idées.',
    wants: 'Anglais conversationnel',
  },
];

function getUserCategory(skills) {
  const skillText = skills.join(' ').toLowerCase();
  if (/(anglais|english|français|francais|espagnol|langue)/.test(skillText)) return 'Langues';
  if (/(design|figma|ui|ux|dessin|photo|illustration)/.test(skillText)) return 'Créativité';
  return 'Technologie';
}

function toPublicProfile(userProfile) {
  const offered = Array.isArray(userProfile.teachSkills) ? userProfile.teachSkills : [];
  const wanted = Array.isArray(userProfile.learnSkills) ? userProfile.learnSkills : [];

  return {
    id: userProfile.userId,
    name: userProfile.fullName,
    location: userProfile.city || 'Ville non renseignée',
    avatar: userProfile.avatar || defaultAvatar,
    about: userProfile.bio || 'Membre de la communauté SkillSwap.',
    offered,
    wanted,
    availability: 'Disponible pour échanger',
    category: getUserCategory(offered),
    title: offered[0] || 'Compétence à partager',
    description: userProfile.bio || 'Découvrez les compétences proposées par ce membre.',
    wants: wanted[0] || 'À définir',
  };
}

export function getAllProfiles() {
  return [...profiles, ...getUserProfiles().map(toPublicProfile)];
}

export function getProfile(id) {
  const existingProfile = profiles.find((profile) => profile.id === id);
  if (existingProfile) return existingProfile;

  const userProfile = getUserProfile(id);
  return userProfile ? toPublicProfile(userProfile) : undefined;
}
