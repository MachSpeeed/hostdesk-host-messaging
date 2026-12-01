const conversations = [
  {
    id: 'mara', guest: 'Mara Chen', initials: 'MC', listing: 'Cedar House · Big Bear Lake', trip: 'Dec 12 – 15 · 2 guests', status: 'needs-reply', unread: true, time: '10:42 AM', category: 'Pre-arrival',
    facts: ['Check-in starts at 4:00 PM.', 'The door code is sent automatically on the morning of check-in.', 'Parking for one car is available in the driveway.'],
    messages: [
      { by: 'host', text: 'Hi Mara! Thanks for booking Cedar House. I’m happy to help with any questions as your trip gets closer.', time: 'Yesterday' },
      { by: 'guest', text: 'Hi Jamie! We’re excited for the trip. Would it be possible to arrive a little earlier on Friday? We’ll be driving up from San Diego.', time: '10:42 AM' }
    ],
    starter: 'Hi Mara, glad you’re looking forward to the trip! Check-in begins at 4:00 PM. I can confirm whether an earlier arrival is possible closer to your stay and will follow up once I know.'
  },
  {
    id: 'elijah', guest: 'Elijah Brooks', initials: 'EB', listing: 'Cedar House · Big Bear Lake', trip: 'Dec 18 – 21 · 4 guests', status: 'needs-reply', unread: true, time: '9:18 AM', category: 'Amenities',
    facts: ['The kitchen has a drip coffee maker and basic cookware.', 'The property has a wood-burning fireplace.', 'Firewood is not included.'],
    messages: [
      { by: 'guest', text: 'Quick question: is firewood provided for the fireplace, or should we bring our own?', time: '9:18 AM' }
    ],
    starter: 'Hi Elijah! The home has a wood-burning fireplace. Firewood isn’t included, so please plan to bring your own if you’d like to use it. Let me know if anything else would help you plan.'
  },
  {
    id: 'sofia', guest: 'Sofia Ramirez', initials: 'SR', listing: 'Pinecone Cabin · Idyllwild', trip: 'Dec 20 – 23 · 2 guests', status: 'needs-reply', unread: false, time: 'Yesterday', category: 'Local tips',
    facts: ['The cabin is about a 10-minute drive from the village center.', 'The host keeps a printed trail guide in the entryway.', 'The host has not verified current trail conditions.'],
    messages: [
      { by: 'host', text: 'Welcome, Sofia! I hope you have a lovely stay in Idyllwild.', time: 'Monday' },
      { by: 'guest', text: 'Thank you! Do you have a favorite easy hike nearby? We’re new to the area.', time: 'Yesterday' }
    ],
    starter: 'Hi Sofia! The cabin has a printed trail guide in the entryway, and the village center is about a 10-minute drive away. I haven’t checked current trail conditions, so I’d recommend confirming those before heading out.'
  },
  {
    id: 'noah', guest: 'Noah Kim', initials: 'NK', listing: 'Cedar House · Big Bear Lake', trip: 'Dec 27 – 30 · 3 guests', status: 'replied', unread: false, time: 'Yesterday', category: 'Check-in',
    facts: ['Check-in starts at 4:00 PM.', 'The door code is sent automatically on the morning of check-in.', 'Parking for one car is available in the driveway.'],
    messages: [
      { by: 'guest', text: 'Could you remind me where we should park when we arrive?', time: 'Yesterday' },
      { by: 'host', text: 'Hi Noah! There is space for one car in the driveway. I’ll send the door code on the morning of your check-in.', time: 'Yesterday' }
    ],
    starter: 'Hi Noah! Parking for one car is available in the driveway. Safe travels, and feel free to reach out if you have other questions.'
  },
  {
    id: 'ava', guest: 'Ava & Theo', initials: 'AT', listing: 'Cedar House · Big Bear Lake', trip: 'Jan 4 – 7 · 2 guests', status: 'replied', unread: false, time: 'Mon', category: 'Checkout',
    facts: ['Checkout is by 11:00 AM.', 'Guests are asked to leave used towels in the bathroom.', 'The host has not listed any additional checkout tasks.'],
    messages: [
      { by: 'guest', text: 'We had a great weekend! What time should we be out tomorrow?', time: 'Monday' },
      { by: 'host', text: 'So glad you enjoyed it! Checkout is by 11:00 AM. Thanks for staying with us.', time: 'Monday' }
    ],
    starter: 'Thanks so much for staying with us, Ava and Theo! Checkout is by 11:00 AM. We’d be happy to host you again.'
  },
  {
    id: 'lucas', guest: 'Lucas Meyer', initials: 'LM', listing: 'Pinecone Cabin · Idyllwild', trip: 'Nov 7 – 9 · 2 guests', status: 'archived', unread: false, time: 'Nov 9', category: 'Past stay',
    facts: ['This reservation has ended.'],
    messages: [
      { by: 'guest', text: 'We checked out and left the keys on the table. Thanks for everything!', time: 'Nov 9' },
      { by: 'host', text: 'Thank you for letting me know, Lucas. You’re welcome back anytime!', time: 'Nov 9' }
    ],
    starter: 'Thanks again for staying with us, Lucas. We hope to welcome you back!' 
  }
];

let selectedId = 'mara';
let activeFilter = 'all';
let searchTerm = '';
let draftMode = 'starter';
let toastTimer;
const list = document.querySelector('#thread-items');
const conversationContent = document.querySelector('#conversation-content');
const guestPanel = document.querySelector('#guest-panel');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function selectedConversation() { return conversations.find((item) => item.id === selectedId); }
function lastMessage(thread) { return thread.messages.at(-1)?.text || ''; }

function visibleThreads() {
  const query = searchTerm.trim().toLowerCase();
  return conversations.filter((thread) => {
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'needs-reply' ? thread.status === 'needs-reply' : thread.status === 'archived');
    const matchesSearch = !query || [thread.guest, thread.listing, thread.category, ...thread.messages.map((message) => message.text)].join(' ').toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });
}

function renderList() {
  const needsReply = conversations.filter((thread) => thread.status === 'needs-reply').length;
  document.querySelector('#needs-count').textContent = String(needsReply);
  document.querySelector('#nav-count').textContent = String(needsReply);
  document.querySelector('#thread-total').textContent = String(visibleThreads().length);
  const threads = visibleThreads();
  if (!threads.length) {
    selectedId = null;
    list.innerHTML = '<div class="empty-list">No conversations match this view.<br>Try another filter or search.</div>';
    return;
  }
  if (!threads.some((thread) => thread.id === selectedId)) selectedId = threads[0].id;
  list.innerHTML = threads.map((thread) => `
    <button class="thread-row ${thread.id === selectedId ? 'active' : ''}" data-thread-id="${thread.id}" aria-pressed="${thread.id === selectedId}">
      <span class="guest-avatar avatar-${thread.id}">${escapeHtml(thread.initials)}</span>
      <span class="thread-row-content"><span class="thread-line"><b>${escapeHtml(thread.guest)}</b><small>${escapeHtml(thread.time)}</small></span><span class="thread-listing">${escapeHtml(thread.listing)}</span><span class="thread-preview">${escapeHtml(lastMessage(thread))}</span><span class="thread-badges"><i class="state-dot ${thread.status}"></i>${thread.status === 'needs-reply' ? '<small>Needs reply</small>' : thread.status === 'archived' ? '<small>Archived</small>' : '<small>Replied</small>'}</span></span>
      ${thread.unread ? '<span class="unread-dot" aria-label="Unread"></span>' : ''}
    </button>`).join('');
  list.querySelectorAll('[data-thread-id]').forEach((button) => button.addEventListener('click', () => {
    selectedId = button.dataset.threadId;
    const thread = selectedConversation();
    thread.unread = false;
    draftMode = 'starter';
    renderList(); renderConversation(); renderGuestPanel();
  }));
}

function renderConversation() {
  const thread = selectedConversation();
  if (!thread) {
    conversationContent.innerHTML = '<div class="conversation-empty"><span>✉</span><h2>Select a conversation</h2><p>Choose a guest thread to view the message history.</p></div>';
    return;
  }
  const messages = thread.messages.map((message) => `
    <div class="message ${message.by === 'host' ? 'from-host' : 'from-guest'}">
      ${message.by === 'guest' ? `<span class="mini-avatar avatar-${thread.id}">${escapeHtml(thread.initials)}</span>` : ''}
      <div class="message-content"><span class="sender-name">${message.by === 'host' ? 'You' : escapeHtml(thread.guest)}</span><div class="bubble">${escapeHtml(message.text)}</div><span class="message-time">${escapeHtml(message.time)}</span></div>
      ${message.by === 'host' ? '<span class="host-message-mark">JM</span>' : ''}
    </div>`).join('');
  const statusLabel = thread.status === 'needs-reply' ? '<span class="status-pill pending"><i></i> Needs reply</span>' : thread.status === 'archived' ? '<span class="status-pill archived">Archived</span>' : '<span class="status-pill replied"><i></i> Replied</span>';
  conversationContent.innerHTML = `
    <div class="conversation-header"><div class="conversation-person"><span class="guest-avatar avatar-${thread.id}">${escapeHtml(thread.initials)}</span><div><h2>${escapeHtml(thread.guest)}</h2><p>${escapeHtml(thread.listing)} <span>·</span> ${escapeHtml(thread.trip)}</p></div></div><div class="conversation-actions">${statusLabel}<button class="more-actions" id="archive-button" aria-label="Archive or reopen conversation">•••</button></div></div>
    <div class="date-divider"><span></span><small>RECENT MESSAGES</small><span></span></div>
    <div class="messages-scroll" id="messages-scroll">${messages}</div>
    <section class="reply-composer" aria-label="Reply composer"><div class="composer-heading"><span class="composer-lock">♧</span><span>Reply to ${escapeHtml(thread.guest.split(' ')[0])}</span><span class="draft-tag">${draftMode === 'ai' ? 'AI DRAFT · REVIEW' : 'DRAFT'}</span></div><textarea id="reply-input" maxlength="1200" placeholder="Write a thoughtful reply..." aria-label="Write a reply"></textarea><div class="composer-tools"><div class="composer-buttons"><button class="tool-button" id="starter-button"><span>✳</span> Use reply starter</button><button class="tool-button ai-tool" id="ai-draft-button"><span>✦</span> Draft with AI</button></div><div class="composer-send"><span id="character-count">0 / 1,200</span><button id="save-reply-button" class="send-button" disabled>Save demo reply <span>↑</span></button></div></div><div class="composer-note">A demo action only. Nothing is sent to a guest.</div></section>`;

  const replyInput = document.querySelector('#reply-input');
  const saveButton = document.querySelector('#save-reply-button');
  replyInput.addEventListener('input', () => {
    saveButton.disabled = !replyInput.value.trim();
    document.querySelector('#character-count').textContent = `${replyInput.value.length.toLocaleString()} / 1,200`;
  });
  document.querySelector('#starter-button').addEventListener('click', () => {
    replyInput.value = thread.starter;
    draftMode = 'starter';
    replyInput.dispatchEvent(new Event('input'));
    document.querySelector('.draft-tag').textContent = 'STARTER · REVIEW';
    replyInput.focus();
  });
  document.querySelector('#ai-draft-button').addEventListener('click', () => generateAiDraft(thread));
  saveButton.addEventListener('click', () => saveDemoReply(thread, replyInput.value));
  document.querySelector('#archive-button').addEventListener('click', () => {
    thread.status = thread.status === 'archived' ? 'needs-reply' : 'archived';
    renderList(); renderConversation(); renderGuestPanel();
    showToast(thread.status === 'archived' ? 'Conversation archived in this demo.' : 'Conversation reopened in this demo.');
  });
}

function renderGuestPanel() {
  const thread = selectedConversation();
  if (!thread) { guestPanel.innerHTML = ''; return; }
  guestPanel.innerHTML = `
    <div class="panel-top"><span>GUEST &amp; RESERVATION</span><button aria-label="More reservation details">•••</button></div>
    <div class="guest-profile"><span class="large-avatar avatar-${thread.id}">${escapeHtml(thread.initials)}</span><h3>${escapeHtml(thread.guest)}</h3><p>Guest · Sample profile</p><button class="profile-link" type="button">View profile <span>↗</span></button></div>
    <div class="reservation-card"><div class="reservation-photo"><span>⌂</span><small>FICTIONAL STAY</small></div><div class="reservation-info"><b>${escapeHtml(thread.listing.split(' · ')[0])}</b><span>${escapeHtml(thread.listing.split(' · ')[1] || '')}</span><div class="reservation-dates"><span>CHECK-IN<small>${escapeHtml(thread.trip.split(' · ')[0].split(' – ')[0])}</small></span><span>CHECK-OUT<small>${escapeHtml(thread.trip.split(' · ')[0].split(' – ')[1] || '')}</small></span></div><span class="guest-count">${escapeHtml(thread.trip.split(' · ')[1] || '2 guests')}</span></div></div>
    <section class="details-section"><h4>Helpful details</h4><ul>${thread.facts.map((fact) => `<li><span>•</span>${escapeHtml(fact)}</li>`).join('')}</ul></section>
    <section class="details-section saved-replies" id="saved-replies"><div class="detail-heading"><h4>Reply notes</h4><span class="note-lock">PRIVATE TO THIS DEMO</span></div><div class="reply-note"><span>✳</span><p>Use confirmed details only. If something is unclear, check with the host before replying.</p></div></section>
    <div class="panel-disclaimer">Synthetic guest details for a portfolio demo. No real reservation or message data.</div>`;
}

function saveDemoReply(thread, text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  thread.messages.push({ by: 'host', text: trimmed, time: 'Just now' });
  thread.status = 'replied';
  thread.unread = false;
  thread.time = 'Now';
  thread.starter = trimmed;
  draftMode = 'starter';
  renderList(); renderConversation(); renderGuestPanel();
  showToast('Saved to this demo thread. It was not sent to a guest.');
}

async function generateAiDraft(thread) {
  const button = document.querySelector('#ai-draft-button');
  const input = document.querySelector('#reply-input');
  button.disabled = true;
  button.innerHTML = '<span>✦</span> Drafting…';
  try {
    const guestMessage = [...thread.messages].reverse().find((message) => message.by === 'guest')?.text || '';
    const response = await fetch('/api/draft', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ guestName: thread.guest, property: thread.listing, reservation: thread.trip, propertyFacts: thread.facts, guestMessage, history: thread.messages.slice(-10) })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not draft a reply.');
    input.value = result.reply;
    draftMode = 'ai';
    input.dispatchEvent(new Event('input'));
    document.querySelector('.draft-tag').textContent = 'AI DRAFT · REVIEW';
    input.focus();
    showToast(result.reviewNote ? `AI draft ready. ${result.reviewNote}` : 'AI draft ready. Review details before saving.');
  } catch (error) {
    showToast(error.message.includes('not configured') ? 'AI mode needs a server-side OPENAI_API_KEY. Use the reply starter to try the demo.' : error.message);
  } finally {
    button.disabled = false;
    button.innerHTML = '<span>✦</span> Draft with AI';
  }
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 4400);
}

document.querySelector('#thread-search').addEventListener('input', (event) => {
  searchTerm = event.target.value;
  renderList(); renderConversation(); renderGuestPanel();
});
document.querySelectorAll('.filter-tab').forEach((tab) => tab.addEventListener('click', () => {
  activeFilter = tab.dataset.filter;
  document.querySelectorAll('.filter-tab').forEach((item) => item.classList.toggle('selected', item === tab));
  renderList(); renderConversation(); renderGuestPanel();
}));
document.querySelector('#compose-button').addEventListener('click', () => showToast('New threads arrive when a guest contacts the host. This demo uses sample conversations.'));
guestPanel.addEventListener('click', (event) => {
  if (event.target.closest('.profile-link')) showToast('Guest profile details are fictional in this demo.');
});
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault(); document.querySelector('#thread-search').focus();
  }
});

renderList(); renderConversation(); renderGuestPanel();
