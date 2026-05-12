function createAndStyleElement(tag, className, content = ''){
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.innerHTML = content;

    return element;
}

function setupCounter(element) {
    let counter = 0;
    const setCounter = (count) => {
        counter = count;
        element.innerHTML = `<button>${count}</button>`
    }
    element.addEventListener('click', () => setCounter(counter + 1))
    setCounter(0);
}

function createPage() {
    const app = document.getElementById('app');
    const nav = document.createElement('nav');
    const homeLinks = createAndStyleElement('a', '', 'Accueil');
    const aboutLinks = createAndStyleElement('a', '', 'À propos');        
    const fetchDataLink = createAndStyleElement('a', '', 'Fetch');
    const networskLink = createAndStyleElement('a', '', 'Réseaux');        

    nav.appendChild(homeLinks);
    nav.appendChild(aboutLinks);
    nav.appendChild(fetchDataLink);
    nav.appendChild(networskLink);

    const subMenu = createAndStyleElement('div', 'sub-menu', `
        <a href="httos://twitter.com" target="_blank">Twitter</a> |
        <a href="httos://facebook.com" target="_blank">Facebook</a> |
        <a href="httos://linkedin.com" target="_blank">LinkedIn</a>   
    `)

    nav.appendChild(subMenu)

    const mainContent = createAndStyleElement('div', 'main-content')

    const homeSection = createAndStyleElement('div', 'section active', `
        
        <h2>Bienveneue sur JavaScript DOM</h2>
        <p>Cliquer sur le bouton pour augmenter le conteur</p>
        <div id="counter" class="counter"></div>
    `)

    const aboutSection = createAndStyleElement('div', 'section', 'Cette page a été uniquement crée en JavScript.');

    const dataSection = createAndStyleElement('div', 'section data-container', '');

    mainContent.appendChild(homeSection);
    mainContent.appendChild(aboutSection);
    mainContent.appendChild(dataSection);

    const footer = createAndStyleElement('footer', '',`  
        <p>&copy; 2024 JavaScript DOM, Tous droits réservés</p>
        <p>
            <a href="httos://twitter.com" target="_blank">Twitter</a> |
            <a href="httos://facebook.com" target="_blank">Facebook</a> |
            <a href="httos://linkedin.com" target="_blank">LinkedIn</a>
        </p>
            
        ̀̀̀̀̀̀̀̀̀̀`)

    app.appendChild(nav);
    app.appendChild(mainContent);
    app.appendChild(footer);

    homeLinks.addEventListener('click', () => {
        showSection(homeSection);
        closeSubMenu();
    })
    
    aboutLinks.addEventListener('click', () => {
        showSection(aboutSection);
        closeSubMenu();
    })
    
    fetchDataLink.addEventListener('click', () => {
        showSection(dataSection);
        fetchData();
        closeSubMenu();
    })

    networskLink.addEventListener('click', (event) => {
        event.stopPropagation()
        subMenu.classList.toggle('active')
    })

    document.addEventListener('click', (event) => {
        if(!nav.contains(event.target)) {
            subMenu.classList.remove('active')
        }
    })



    const counterElement = document.getElementById('counter');
    setupCounter(counterElement);
}

function showSection(section) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'))
    section.classList.add('active')
}

function closeSubMenu() {
    const subMenu = document.querySelector('.sub-menu')
    if(subMenu.classList.contains('active')) {
        subMenu.classList.remove('active');
    }
}

async function fetchData() {
    const dataContainer = document.querySelector('.data-container')
    dataContainer.innerHTML = '';

    const loadingElement = createAndStyleElement('div', 'loading', 'Loading...');
    dataContainer.appendChild(loadingElement);

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();

        setTimeout(() => {
            dataContainer.removeChild(loadingElement);

            data.slice(0, 5).forEach(item => {
                const dataTitle = createAndStyleElement('h2', '', item.title)
                const dataBody = createAndStyleElement('p', '', item.body)

                dataContainer.appendChild(dataTitle)
                dataContainer.appendChild(dataBody)
            })
        }, 1000);

    } catch (error) {
        dataContainer.removeChild(loadingElement);
        dataContainer.textContent = 'Failled to fetch data';
    }
}

createPage()