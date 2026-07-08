        // Grab the elements
        const addEmployeeBtn = document.getElementById('addemployee');
        const closeDrawerBtn = document.getElementById('closeDrawer');
        const employeeDrawer = document.getElementById('employeeDrawer');
        const drawerOverlay = document.getElementById('drawerOverlay');

        // Function to open drawer
        function openDrawer() {
            employeeDrawer.classList.add('open');
            drawerOverlay.classList.add('open');
        }

        // Function to close drawer
        function closeDrawer() {
            employeeDrawer.classList.remove('open');
            drawerOverlay.classList.remove('open');
        }

        // Event Listeners
        addEmployeeBtn.addEventListener('click', openDrawer);
        closeDrawerBtn.addEventListener('click', closeDrawer);

        // Close the drawer if the user clicks anywhere on the dark overlay
        drawerOverlay.addEventListener('click', closeDrawer);