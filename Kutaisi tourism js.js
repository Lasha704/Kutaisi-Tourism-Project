/* ============================================
 ADVANCED JS (ES6+): Arrow Functions & Setup
 ================================================ */
const Application = async () => {
    const first_name = document.getElementById('f_name');
    const last_name = document.getElementById('l_name');
    const email = document.getElementById('user_email');
    const select_tour = document.getElementById('tour_options');
    const userForm = document.getElementById('user_form');

/* =============================================================
 ASYNC JS & API: FETCHING WEATHER FORECAST INFORMATION
=================================================================*/
try { 
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=42.2679&longitude=42.6946&current_weather=true');
    if (!response.ok) throw new Error('Weather fetch failed');
    const data = await response.json();
    const {temperature} = data.current_weather;
    updateWeatherUI(temperature);
    } 
    catch (error) {console.error("Could not fetch the weather:", error);}
    
/* =====================================================================================
    DYNAMIC DOM MANIPULATION & INTERACTION (WARNING POPS UP FOR SPECIFIC TOUR OPTIONS)
=========================================================================================*/
    select_tour.addEventListener('change', (x) => {

        const existing_notice = document.getElementById('dynamic_notice');
        if (existing_notice) { existing_notice.remove(); }

        const selected_tour_name = x.target.value;
        if (selected_tour_name.includes('Canyon') || selected_tour_name.includes('Cave')) {
            const notice = document.createElement('p');
            notice.id = 'dynamic_notice';
            notice.innerHTML = `<strong>Note:</strong> We recommend outdoor clothing for the ${selected_tour_name}`;
            notice.style.color = 'var(--background_blue)';
            notice.style.fontSize = '14px';
            notice.style.marginTop = '-10px';
            notice.style.marginBottom = '15px';
            select_tour.insertAdjacentElement('afterend', notice);
        };
    });

/* ================================================
    FORM VALIDATION & ERROR HANDLING
==================================================== */
    userForm.addEventListener('submit', (page) => {
        page.preventDefault();

        const existing_error = document.getElementById('form_error_msg');
        if (existing_error)  { existing_error.remove(); }

        const selected_check = document.querySelector('input[name="travel"]:checked');
        if (!first_name.value.trim() || !last_name.value.trim() || !email.value.trim() || !selected_check) {
            const error_message = document.createElement('div');
            error_message.id = 'form_error_msg';
            error_message.innerHTML = `Error! Please fill out all mandatory fields (First and last name, email, and travel type) before submitting!`;
            error_message.style.background = '#fde8e8';
            error_message.style.color = 'darkred';
            error_message.style.padding = '12px';
            error_message.style.borderRadius = '8px';
            error_message.style.marginTop = '15px';
            error_message.style.fontSize = '15px';
            
            userForm.appendChild(error_message);
            return;
        }

        alert(`Thank you for booking, ${first_name.value}! Your request has been logged.`);
        userForm.reset(); 
        localStorage.removeItem('tourist_name');
    });
};

/* =============================================
    EXTRA ES6+ FEATURES SHOWCASE
 ===============================================*/
    const updateWeatherUI = (temp) => {
    const video_section = document.getElementById('video');
    const weather_widget = document.createElement('div');
    weather_widget.innerHTML = `
    <div style=
    "display: flex; flex-direction: column; justify-content: center;
    background: white; 
    padding: 20px; 
    border-radius: 12px; 
    box-shadow: var(--shadow_small); 
    border-left: 4px solid var(--emerald_green); 
    margin-bottom: 20px;
    max-width: 260px; min-width: 200px;"> 
    <h4 style="color: var(--dark_blue); margin-bottom: 8px; font-size: 15px;">Live dashboard</h4> 
    <p style="font-size: 15px; color: black;">Current temperature: ${temp}°C </p> 
    <p style="font-size: 13px; color: #64748b;">But you can go an exciting adventure in Kutaisi in any temperature!</p> </div>`;

    video_section.insertBefore(weather_widget, video_section.firstChild);
    };

document.addEventListener('DOMContentLoaded', Application);