// Step 1: Add-skill form logic — reads input and appends a <li> to the first skills list
document.addEventListener('DOMContentLoaded', function () { // wait until the DOM is ready
  const skillInput = document.getElementById('skillInput'); // grab the text input
  const addSkillBtn = document.getElementById('addSkillBtn'); // grab the add button
  const firstSkillsList = document.querySelector('#skills ul.skills'); // find the first skills <ul>

  if (skillInput && addSkillBtn && firstSkillsList) { // ensure the elements exist
    addSkillBtn.addEventListener('click', () => { // run when the button is clicked
      const value = (skillInput.value || '').trim(); // read and trim the typed skill
      if (!value) return; // do nothing if the field is empty
      const li = document.createElement('li'); // create a new list item
      li.textContent = value; // put the skill text inside the list item
      firstSkillsList.appendChild(li); // append the new item to the list
      skillInput.value = ''; // clear the input field
    });
  }

  // Step 2: Project arrays — title, description, deadline, images
  const projectTitles = ['Santander Wallet', 'Remote-Control Car', 'Portfolio Website']; // names of the projects
  const projectDescs  = [
    'Wallet for in-store and online payments built with a team at Banco Santander.', // description 1
    'Physical RC car project; responsible for code and design.', // description 2
    'Personal portfolio with dynamic sections and theming.' // description 3
  ];
  const projectDates  = ['2026-06-30', '2024-05-15', '2025-12-31']; // deadlines (use a placeholder if unknown)
  const projectImgs   = ['Wallet.png','Car.png','']; // project images mapped 1:1 to titles

  const list = document.getElementById('projectList'); // container where projects will be rendered
  const today = new Date(); // current date to compare deadlines

  if (list) { // only run if the container exists
    for (let i = 0; i < projectTitles.length; i++) { // loop over the arrays by index
      const d = new Date(projectDates[i]); // parse each deadline string to a Date
      const status = d > today ? 'Ongoing' : 'Completed'; // comparator determining current status
      const card = document.createElement('div'); // create a grid column
      card.className = 'col'; // use grid column class
      card.innerHTML = `
        <div class="card h-100" style="border:1px solid #ccc;border-radius:8px;background:var(--card-bg);">
          <img src="${projectImgs[i]}" alt="${projectTitles[i]} image" style="width:100%;height:140px;object-fit:cover;border-top-left-radius:8px;border-top-right-radius:8px;${projectImgs[i] ? '' : 'display:none;'}"> <!-- displays the project image when a filename is provided -->
          <div class="card-body" style="padding:12px;">
            <h5 class="card-title" style="margin:0 0 8px 0;">${projectTitles[i]}</h5>
            <p class="card-text" style="margin:0 0 8px 0;">${projectDescs[i]}</p>
            <p class="card-text" style="margin:0;"><small class="text-muted">Deadline: ${projectDates[i]} — Status: <strong>${status}</strong></small></p>
          </div>
        </div>`; // simple card with title, description, deadline, and status
      list.appendChild(card); // place the card into the projects container
    }
  }

  // Step 4: Resume download counter — persists count in localStorage and shows it near the button
  const resumeBtn = document.querySelector('a[download]'); // locate the resume <a download>
  const countEl = document.getElementById('resumeCount'); // span that will display the count
  let count = parseInt(localStorage.getItem('resumeDownloadCount') || '0', 10); // read saved count (or 0)

  if (countEl) { countEl.textContent = String(count); } // paint the current count on load

  if (resumeBtn) { // attach a click handler only if the button exists
    resumeBtn.addEventListener('click', () => { // run each time the user downloads the resume
      count += 1; // increment the counter
      localStorage.setItem('resumeDownloadCount', String(count)); // persist the new value
      if (countEl) countEl.textContent = String(count); // update the on-screen number
    });
  }

  // Step 5: Dynamically build Experience and Education tables
  const experienceData = [ // array of work entries
    { company: 'Santander', role: 'Project & Product Manager intern', start: '2023-06', end: '2023-09' }, // entry 1
    { company: 'EDP', role: 'AI Assistant', start: '2024-06', end: '2024-08' } // entry 2
  ];
  const educationData = [ // array of education entries
    { institution: 'Universidad Carlos III de Madrid', program: 'CS & Business', start: '2019', end: 'Present' }, // entry 1
    { institution: 'University of Minnesota', program: 'Exchange', start: '2023', end: '2024' }, // entry 2
    { institution: 'Northern Arizona University (NAU)', program: 'Exchange', start: '2024', end: '2025' } // entry 3
  ];

  function buildTable(containerId, headers, rows) { // helper that creates a table from headers + rows
    const host = document.getElementById(containerId); // find the container where the table will go
    if (!host) return; // stop if the container is missing
    const table = document.createElement('table'); // create the <table> element
    const thead = document.createElement('thead'); // create the <thead> element
    const tbody = document.createElement('tbody'); // create the <tbody> element

    const trHead = document.createElement('tr'); // header row
    headers.forEach(h => { // for each header title
      const th = document.createElement('th'); // create a <th> cell
      th.textContent = h; // put the header text in the cell
      trHead.appendChild(th); // add the cell to the header row
    });
    thead.appendChild(trHead); // attach the header row to <thead>

    rows.forEach(r => { // for each data object (row)
      const tr = document.createElement('tr'); // create a <tr>
      Object.values(r).forEach(v => { // iterate values in insertion order
        const td = document.createElement('td'); // create a <td>
        td.textContent = v; // set the cell text
        tr.appendChild(td); // add the cell to the row
      });
      tbody.appendChild(tr); // append the row to <tbody>
    });

    table.appendChild(thead); // assemble: add <thead> to <table>
    table.appendChild(tbody); // assemble: add <tbody> to <table>
    host.innerHTML = ''; // clear anything that was inside the container
    host.appendChild(table); // mount the completed table
  }

  buildTable('experienceDynamic', ['Company', 'Role', 'Start', 'End'], experienceData); // render the Experience table
  buildTable('educationDynamic', ['Institution', 'Program', 'Start', 'End'], educationData.map(e => ({institution:e.institution, program:e.program, start:e.start, end:e.end}))); // render the Education table

  // Bonus: Light/Dark toggle + live style customization
  const toggleBtn = document.getElementById('themeToggle'); // button that switches the theme
  const fontSizeCtl = document.getElementById('fontSizeControl'); // range input to change base font size
  const bgCtl = document.getElementById('bgColorControl'); // color input to change the --brand-bg variable

  if (toggleBtn) { // if the toggle button exists
    toggleBtn.addEventListener('click', () => { // on click, flip the 'light' class on <body>
      document.body.classList.toggle('light'); // add/remove the light theme class to switch variables
    });
  }

  if (fontSizeCtl) { // if the font size slider exists
    fontSizeCtl.addEventListener('input', () => { // on any slider change
      document.documentElement.style.setProperty('--font-base', fontSizeCtl.value + 'px'); // update the CSS variable
    });
  }

  if (bgCtl) { // if the color picker exists
    bgCtl.addEventListener('input', () => { // when the color changes
      document.documentElement.style.setProperty('--brand-bg', bgCtl.value); // set the background color variable
    });
  }
});


