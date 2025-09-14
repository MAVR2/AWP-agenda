const addBtn = document.getElementById('add-contact');
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('close');
const saveBtn = document.getElementById('save');
const contactList = document.getElementById('contact-list');
const search = document.getElementById('search');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

function renderContacts() {
    contactList.innerHTML = '';
    const filter = search.value.toLowerCase();
    contacts
        .filter(c => c.name.toLowerCase().includes(filter))
        .forEach(c => {
            const row = document.createElement('tr');
            row.innerHTML = `<td>${c.name}</td><td>${c.phone}</td><td>${c.email}</td>`;
            contactList.appendChild(row);
        });
}

addBtn.onclick = () => modal.style.display = 'block';
closeBtn.onclick = () => modal.style.display = 'none';

saveBtn.onclick = () => {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    if (name && phone && email) {
        contacts.push({ name, phone, email });
        localStorage.setItem('contacts', JSON.stringify(contacts));
        renderContacts();
        modal.style.display = 'none';
        document.getElementById('name').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('email').value = '';
    }
}

search.addEventListener('input', renderContacts);

renderContacts();


if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(() => {
            console.log('Service Worker registrado');
        });
    });
}
