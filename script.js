// Function to load personal information
function loadPersonalInfo() {
    fetch('personalInfo.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Personal information not available');
            }
            return response.json();
        })
        .then(data => {
            const fullName = `${data.firstName} ${data.middleName} ${data.lastName}`.replace(/\s+/g, ' ').trim();

            document.getElementById('fullName').innerText = fullName;
            document.getElementById('bio').innerText = data.bio;
            document.getElementById('dob').innerText = `Date of Birth: ${data.dateOfBirth}`;

            document.getElementById('profileHeader').classList.add('show');
        })
        .catch(error => {
            console.error('Error loading personal info:', error);
            showError('profileHeader', 'Data not available');
        });
}

// Function to load address information
function loadAddress() {
    fetch('addresses.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Address information not available');
            }
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('addressContent');
            container.innerHTML = '';

            const addressDiv = document.createElement("div");
            addressDiv.className = "address-content";

            addressDiv.innerHTML = `
  <div class="address-minimal">
    <div class="address-title">
      <i class="fa-solid fa-location-dot"></i>
      <span class="address-title-text">${data.addressType || 'Contact'} Address</span>
    </div>
    
    <div class="address-details-minimal">
      <div class="detail-row">
        <span class="detail-label">House No:</span>
        <span class="detail-value">${data.houseNo }</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Ward No:</span>
        <span class="detail-value">${data.wardNo }</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">City:</span>
        <span class="detail-value">${data.city}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">District:</span>
        <span class="detail-value">${data.district }</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">State:</span>
        <span class="detail-value">${data.state }</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Country:</span>
        <span class="detail-value">${data.country }</span>
      </div>
    </div>
  </div>
`;
            container.appendChild(addressDiv);



            document.getElementById('addressSection').classList.add('show');
        })
        .catch(error => {
            console.error('Error loading address:', error);
            showError('addressSection', 'Data not available');
        });
}

function loadContact() {
    fetch('personalInfo.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Contact information not available');
            }
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('contactContent');
            container.innerHTML = '';

            const contactDiv = document.createElement("div");
            contactDiv.className = "contact-content";

           contactDiv.innerHTML = `
  <div class="contact-simple">
    
    <div class="contact-list">
      <div class="contact-item-simple">
        <div class="contact-icon-wrapper">
          <i class="fas fa-envelope ${data.email}"></i>
        </div>
        <div class="contact-info">
          <div class="contact-label">Email</div>
          <div class="contact-text">
            ${data.email ? `
              <a href="mailto:${data.email}" class="contact-link">
                ${data.email}
               
              </a>
            ` : '<span class="contact-empty">—</span>'}
          </div>
        </div>
      </div>
      
      <div class="contact-item-simple">
        <div class="contact-icon-wrapper">
          <i class="fas fa-phone ${data.phoneNo }"></i>
        </div>
        <div class="contact-info">
          <div class="contact-label">Phone</div>
          <div class="contact-text">
            ${data.phoneNo ? `
              <a href="tel:${data.phoneNo}" class="contact-link phone">
                ${data.phoneNo}
         
              </a>
            ` : '<span class="contact-empty">—</span>'}
          </div>
        </div>
      </div>
    </div>
  </div>
`;
            container.appendChild(contactDiv);



            document.getElementById('contactSection').classList.add('show');
        })
        .catch(error => {
            console.error('Error loading contact:', error);
            showError('contactSection', 'Data not available');
        });
}

// Function to load skills
function loadSkills() {
    fetch('skills.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Skills information not available');
            }
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('skillsContent');
            container.innerHTML = '';

            data.forEach(skill => {
                const skillDiv = document.createElement('div');
                skillDiv.className = 'skill-item';

                const skillHeader = document.createElement('div');
                skillHeader.className = 'skill-header';

                const skillName = document.createElement('span');
                skillName.className = 'skill-name';
                skillName.innerText = skill.skillName;

                const skillLevel = document.createElement('span');
                skillLevel.className = 'skill-level';
                skillLevel.innerText = skill.skillLevel;

                skillHeader.appendChild(skillName);
                skillHeader.appendChild(skillLevel);
                skillDiv.appendChild(skillHeader);

                if (skill.yearsOfExperience) {
                    const expDiv = document.createElement('div');
                    expDiv.className = 'skill-experience';
                    expDiv.innerText = `Experience: ${skill.yearsOfExperience} years`;
                    skillDiv.appendChild(expDiv);
                }

                container.appendChild(skillDiv);
            });

            document.getElementById('skillsSection').classList.add('show');
        })
        .catch(error => {
            console.error('Error loading skills:', error);
            showError('skillsSection', 'Data not available');
        });
}

// Function to load education
function loadEducation() {
    fetch('education.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Education information not available');
            }
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('educationContent');
            container.innerHTML = '';

            data.forEach(edu => {
                const eduDiv = document.createElement('div');
                eduDiv.className = 'education-item';

                const degreeDiv = document.createElement('div');
                degreeDiv.className = 'degree';
                degreeDiv.innerText = edu.degree;
                eduDiv.appendChild(degreeDiv);

                const institutionDiv = document.createElement('div');
                institutionDiv.className = 'institution';
                institutionDiv.innerText = edu.institution;
                eduDiv.appendChild(institutionDiv);

                const boardDiv = document.createElement('div');
                boardDiv.className = 'board-university';
                boardDiv.innerText = edu.boardOrUniversity;
                eduDiv.appendChild(boardDiv);

                if (edu.passingYear) {
                    const yearDiv = document.createElement('div');
                    yearDiv.className = 'passing-year';
                    const year = new Date(edu.passingYear).getFullYear();
                    yearDiv.innerText = `Passing Year: ${year}`;
                    eduDiv.appendChild(yearDiv);
                } else {
                    const yearDiv = document.createElement('div');
                    yearDiv.className = 'passing-year';
                    yearDiv.innerText = 'Currently Pursuing';
                    eduDiv.appendChild(yearDiv);
                }

                container.appendChild(eduDiv);
            });

            document.getElementById('educationSection').classList.add('show');
        })
        .catch(error => {
            console.error('Error loading education:', error);
            showError('educationSection', 'Data not available');
        });
}

// Function to load projects
function loadProjects() {
    fetch('projects.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Projects information not available');
            }
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('projectsContent');
            container.innerHTML = '';

            const projectDiv = document.createElement('div');
            projectDiv.className = 'project-item';

            const titleDiv = document.createElement('div');
            titleDiv.className = 'project-title';
            titleDiv.innerText = data.projectTitle;
            projectDiv.appendChild(titleDiv);

            const roleDiv = document.createElement('div');
            roleDiv.className = 'project-role';
            roleDiv.innerText = `Role: ${data.role}`;
            projectDiv.appendChild(roleDiv);

            const dateDiv = document.createElement('div');
            dateDiv.className = 'project-date';
            const startDate = new Date(data.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
            const endDate = new Date(data.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
            dateDiv.innerText = `Duration: ${startDate} - ${endDate}`;
            projectDiv.appendChild(dateDiv);

            const descDiv = document.createElement('div');
            descDiv.className = 'project-description';
            descDiv.innerText = data.description;
            projectDiv.appendChild(descDiv);

            container.appendChild(projectDiv);
            document.getElementById('projectsSection').classList.add('show');
        })
        .catch(error => {
            console.error('Error loading projects:', error);
            showError('projectsSection', 'Data not available');
        });
}

// Function to show error message
function showError(sectionId, message) {
    const section = document.getElementById(sectionId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerText = message;
    section.innerHTML = '';
    section.appendChild(errorDiv);
    section.classList.add('show');
}

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    const loading = document.getElementById('loading');
    loading.style.display = 'none';

    loadPersonalInfo();
    loadContact();
    loadAddress();
    loadSkills();
    loadEducation();
    loadProjects();
});