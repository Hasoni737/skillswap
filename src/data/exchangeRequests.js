import { getProfile } from './profiles';

const REQUESTS_STORAGE_KEY = 'skillswap_exchange_requests';
const SAMPLE_STATUSES_STORAGE_KEY = 'skillswap_sample_request_statuses';
const SAMPLE_REQUESTS = [
  {
    senderUserId: 'fatima',
    offeredSkill: 'Anglais conversationnel',
    requestedSkill: 'Python',
    message: 'Bonjour, je serais ravie de pratiquer l’anglais avec vous et de découvrir Python.',
  },
  {
    senderUserId: 'thomas',
    offeredSkill: 'Développement Java',
    requestedSkill: 'Anglais professionnel',
    message: 'Bonjour, je peux vous accompagner en Java et aimerais améliorer mon anglais.',
  },
];

function readStoredArray(key) {
  const storedValue = localStorage.getItem(key);
  if (!storedValue) return [];

  try {
    const value = JSON.parse(storedValue);
    if (Array.isArray(value)) return value;
    console.error(`The saved exchange request data for ${key} is invalid; clearing it.`);
  } catch (error) {
    console.error(`Could not read ${key} from localStorage.`, error);
  }

  localStorage.removeItem(key);
  return [];
}

function readSampleStatuses() {
  const storedValue = localStorage.getItem(SAMPLE_STATUSES_STORAGE_KEY);
  if (!storedValue) return {};

  try {
    const statuses = JSON.parse(storedValue);
    if (statuses && typeof statuses === 'object' && !Array.isArray(statuses)) return statuses;
    console.error('The saved sample request statuses are invalid; clearing them.');
  } catch (error) {
    console.error('Could not read sample request statuses from localStorage.', error);
  }

  localStorage.removeItem(SAMPLE_STATUSES_STORAGE_KEY);
  return {};
}

export function saveExchangeRequest({
  senderUserId,
  senderName,
  senderAvatar,
  recipientUserId,
  offeredSkill,
  requestedSkill,
  message,
}) {
  const request = {
    id: `request-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    senderUserId,
    senderName,
    senderAvatar,
    recipientUserId,
    offeredSkill,
    requestedSkill,
    message,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  const requests = readStoredArray(REQUESTS_STORAGE_KEY);
  localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify([...requests, request]));
  return request;
}

function getSampleRequests(userId) {
  const statuses = readSampleStatuses();
  const now = Date.now();

  return SAMPLE_REQUESTS.map((request, index) => {
    const id = `sample-${userId}-${index + 1}`;
    return {
      ...request,
      id,
      recipientUserId: userId,
      createdAt: new Date(now - (index + 1) * 86400000).toISOString(),
      status: statuses[`${userId}:${id}`] || 'pending',
      isSample: true,
    };
  });
}

export function getIncomingRequests(userId) {
  const requests = readStoredArray(REQUESTS_STORAGE_KEY)
    .filter((request) => request.recipientUserId === userId);

  return [...requests, ...getSampleRequests(userId)]
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt));
}

export function updateIncomingRequestStatus(userId, requestId, status, isSample = false) {
  if (isSample) {
    const statuses = readSampleStatuses();
    statuses[`${userId}:${requestId}`] = status;
    localStorage.setItem(SAMPLE_STATUSES_STORAGE_KEY, JSON.stringify(statuses));
    return;
  }

  const requests = readStoredArray(REQUESTS_STORAGE_KEY);
  const updatedRequests = requests.map((request) => (
    request.id === requestId && request.recipientUserId === userId
      ? { ...request, status }
      : request
  ));
  localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(updatedRequests));
}

export function getRequestSender(request) {
  const profile = getProfile(request.senderUserId);
  if (profile) return profile;

  return {
    id: request.senderUserId,
    name: request.senderName || 'Membre SkillSwap',
    avatar: request.senderAvatar || '',
  };
}
