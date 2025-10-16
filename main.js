let contacts = [];
function loadContacts() {
    const savedContacts = localStorage.getItem('phonebook');
    if (savedContacts) {
        contacts = JSON.parse(savedContacts);
    } else {
        contacts = [...mockContacts];
        saveContacts();
    }
    renderContacts();
}
function saveContacts() {
    localStorage.setItem('phonebook', JSON.stringify(contacts));
}
function renderContacts(filteredContacts = null) {
    const contactsList = document.getElementById('contactsList');
    const contactsToRender = filteredContacts || contacts;
    
    contactsList.innerHTML = '';
    
    if (contactsToRender.length === 0) {
        contactsList.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <h2>No contacts found</h2>
            </div>
        `;
        updateStats();
        return;
    }
    contactsToRender.forEach(contact => {
        const card = document.createElement('div');
        card.className = 'contact-card';
        card.innerHTML = `
            <h3>${contact.name}</h3>
            <p>${contact.phone}</p>
            <div class="contact-actions">
                <button class="btn btn-warning" onclick="editContact('${contact.id}')">Edit</button>
                <button class="btn btn-danger" onclick="deleteContact('${contact.id}')">Delete</button>
            </div>
        `;
        contactsList.appendChild(card);
    });
    
    updateStats();
}

function updateStats() {
    document.getElementById('totalContacts').textContent = contacts.length;
}

function addContact(event) {
    event.preventDefault();
    
    const name = document.getElementById('addName').value.trim();
    const phone = document.getElementById('addPhone').value.trim();
    
    if (!name || !phone) {
        alert('Please fill in all fields');
        return;
    }
    
    const newContact = {
        id: Date.now().toString(),
        name: name,
        phone: phone
    };
    
    contacts.push(newContact);
    saveContacts();
    renderContacts();
    
    document.getElementById('addForm').reset();
    
    alert('Contact added successfully!');
}

function deleteContact(id) {
    if (confirm('Are you sure you want to delete this contact?')) {
        contacts = contacts.filter(contact => contact.id !== id);
        saveContacts();
        renderContacts();
        alert('Contact deleted successfully!');
    }
}

function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;
    
    const newName = prompt('Enter new name:', contact.name);
    if (newName === null) return;
    
    const newPhone = prompt('Enter new phone:', contact.phone);
    if (newPhone === null) return;
    
    if (newName.trim() && newPhone.trim()) {
        contact.name = newName.trim();
        contact.phone = newPhone.trim();
        saveContacts();
        renderContacts();
        alert('Contact updated successfully!');
    } else {
        alert('Name and phone cannot be empty');
    }
}
document.getElementById('addForm').addEventListener('submit', addContact);

loadContacts();
