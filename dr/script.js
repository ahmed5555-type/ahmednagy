 // بيانات الترجمة
        const translations = {
            ar: {
                themeText: "الوضع الداكن",
                langText: "English",
                headerTitle: "د. أحمد ناجى - العيادة الطبية",
                headerSubtitle: "رعاية طبية متكاملة لصحة أفضل",
                servicesTitle: "الخدمات الطبية المقدمة",
                serviceTitles: [
                    "الطب الباطني",
                    "فحوصات طبية", 
                    "وصفات طبية",
                    "استشارات متخصصة",
                    "متابعة الرعاية",
                    "تقارير طبية"
                ],
                serviceDescriptions: [
                    "تشخيص وعلاج الأمراض الباطنية والحالات المزمنة",
                    "فحوصات طبية دورية شاملة ورعاية وقائية",
                    "وصف الأدوية المناسبة وخطط العلاج المتكاملة",
                    "استشارات طبية متخصصة ونصائح للرعاية الصحية",
                    "متابعة مستمرة ورعاية ما بعد العلاج للتعافي الأمثل",
                    "تقارير طبية مفصلة وتوثيق كامل للمرضى"
                ],
                searchPlaceholder: "ابحث عن مريض بالاسم...",
                addPatientText: "إضافة مريض جديد",
                thName: "اسم المريض",
                thCondition: "الشكوى/التشخيص", 
                thMedication: "الدواء الموصوف",
                thAppointment: "موعد الكشف",
                thFollowUp: "موعد الإعادة",
                thActions: "الإجراءات",
                footerText: "جميع الحقوق محفوظة © عيادة د. أحمد ناجى 2025",
                modalTitles: {
                    add: "إضافة مريض جديد",
                    edit: "تعديل بيانات المريض"
                },
                labelName: "اسم المريض",
                labelAge: "عمر المريض",
                labelCondition: "الشكوى/التشخيص",
                labelMedication: "الدواء الموصوف", 
                labelAppointment: "موعد الكشف",
                labelFollowUp: "موعد الإعادة",
                labelNotes: "ملاحظات إضافية",
                notesPlaceholder: "أي معلومات إضافية عن المريض...",
                cancelBtn: "إلغاء",
                savePatientText: "حفظ بيانات المريض",
                editBtn: "تعديل",
                deleteBtn: "حذف",
                emptyState: {
                    icon: "fas fa-user-injured",
                    title: "لا توجد بيانات للمرضى",
                    description: 'انقر على زر "إضافة مريض جديد" لإضافة أول مريض'
                },
                notifications: {
                    add: "تم إضافة المريض بنجاح",
                    edit: "تم تعديل بيانات المريض بنجاح", 
                    delete: "تم حذف بيانات المريض بنجاح"
                },
                deleteConfirm: "هل أنت متأكد من حذف بيانات هذا المريض؟"
            },
            en: {
                themeText: "Dark Mode", 
                langText: "العربية",
                headerTitle: "Dr. Ahmed Nagy Clinic",
                headerSubtitle: "Comprehensive Medical Care for Better Health",
                servicesTitle: "Our Medical Services",
                serviceTitles: [
                    "Internal Medicine",
                    "Health Checkups",
                    "Prescription & Treatment", 
                    "Specialist Consultations",
                    "Follow-up Care",
                    "Medical Reports"
                ],
                serviceDescriptions: [
                    "Diagnosis and treatment of internal diseases and chronic conditions",
                    "Comprehensive periodic medical examinations and preventive care",
                    "Appropriate medication prescriptions and treatment plans",
                    "Expert medical consultations and specialized healthcare advice", 
                    "Continuous monitoring and post-treatment care for optimal recovery",
                    "Detailed medical reports and documentation for patients"
                ],
                searchPlaceholder: "Search for a patient by name...",
                addPatientText: "Add New Patient",
                thName: "Patient Name",
                thCondition: "Condition/Diagnosis",
                thMedication: "Prescribed Medication", 
                thAppointment: "Appointment Date",
                thFollowUp: "Follow-up Date",
                thActions: "Actions",
                footerText: "All Rights Reserved © Dr. Ahmed Nagy Clinic 2025",
                modalTitles: {
                    add: "Add New Patient",
                    edit: "Edit Patient Data"
                },
                labelName: "Patient Name",
                labelAge: "Patient Age", 
                labelCondition: "Condition/Diagnosis",
                labelMedication: "Prescribed Medication",
                labelAppointment: "Appointment Date",
                labelFollowUp: "Follow-up Date",
                labelNotes: "Additional Notes",
                notesPlaceholder: "Any additional information about the patient...",
                cancelBtn: "Cancel",
                savePatientText: "Save Patient Data", 
                editBtn: "Edit",
                deleteBtn: "Delete",
                emptyState: {
                    icon: "fas fa-user-injured",
                    title: "No Patient Data",
                    description: 'Click the "Add New Patient" button to add your first patient'
                },
                notifications: {
                    add: "Patient added successfully",
                    edit: "Patient data updated successfully",
                    delete: "Patient data deleted successfully" 
                },
                deleteConfirm: "Are you sure you want to delete this patient's data?"
            }
        };

        // بيانات المثال
        let patients = JSON.parse(localStorage.getItem('clinicPatients')) || [
            {
                id: 1,
                name: "Mohamed El-Sayed",
                age: 45,
                condition: "Hypertension (High Blood Pressure)",
                medication: "Adalat 20mg once daily",
                appointmentDate: "2023-10-15",
                followUpDate: "2023-11-15",
                notes: "Patient needs to monitor blood pressure daily"
            },
            {
                id: 2,
                name: "Fatma Mahmoud", 
                age: 52,
                condition: "Type 2 Diabetes",
                medication: "Metformin 500mg twice daily",
                appointmentDate: "2023-10-20",
                followUpDate: "2023-11-20", 
                notes: "Recommended diet control and regular exercise"
            },
            {
                id: 3,
                name: "Ahmed Ali",
                age: 32,
                condition: "Severe Cold and Flu", 
                medication: "Paracetamol, Antibiotic course",
                appointmentDate: "2023-10-25",
                followUpDate: "2023-11-05",
                notes: "Advised rest and hydration"
            }
        ];

        // العناصر
        const patientsTableBody = document.getElementById('patientsTableBody');
        const patientModal = document.getElementById('patientModal');
        const patientForm = document.getElementById('patientForm');
        const modalTitle = document.getElementById('modalTitle');
        const closeModal = document.getElementById('closeModal');
        const cancelBtn = document.getElementById('cancelBtn');
        const addPatientBtn = document.getElementById('addPatientBtn');
        const searchInput = document.getElementById('searchInput');
        const patientIdInput = document.getElementById('patientId');
        const patientNameInput = document.getElementById('patientName');
        const patientAgeInput = document.getElementById('patientAge');
        const patientConditionInput = document.getElementById('patientCondition');
        const patientMedicationInput = document.getElementById('patientMedication');
        const appointmentDateInput = document.getElementById('appointmentDate');
        const followUpDateInput = document.getElementById('followUpDate');
        const notesInput = document.getElementById('notes');
        const themeToggle = document.getElementById('themeToggle');
        const langToggle = document.getElementById('langToggle');
        const themeText = document.getElementById('themeText');
        const langText = document.getElementById('langText');

        // حالة التطبيق
        let currentLang = 'ar';
        let isDarkMode = localStorage.getItem('darkMode') === 'true';

        // تطبيق الوضع الداكن
        function applyDarkMode() {
            if (isDarkMode) {
                document.body.classList.add('dark-mode');
                themeText.textContent = currentLang === 'ar' ? 'الوضع الفاتح' : 'Light Mode';
                themeToggle.innerHTML = `<i class="fas fa-sun"></i><span id="themeText">${themeText.textContent}</span>`;
            } else {
                document.body.classList.remove('dark-mode');
                themeText.textContent = currentLang === 'ar' ? 'الوضع الداكن' : 'Dark Mode';
                themeToggle.innerHTML = `<i class="fas fa-moon"></i><span id="themeText">${themeText.textContent}</span>`;
            }
            localStorage.setItem('darkMode', isDarkMode);
        }

        // تغيير اللغة
        function changeLanguage(lang) {
            currentLang = lang;
            localStorage.setItem('language', lang);
            
            const t = translations[lang];
            
            // تحديث النصوص
            document.getElementById('headerTitle').textContent = t.headerTitle;
            document.getElementById('headerSubtitle').textContent = t.headerSubtitle;
            document.getElementById('servicesTitle').textContent = t.servicesTitle;
            document.getElementById('searchInput').placeholder = t.searchPlaceholder;
            document.getElementById('addPatientText').textContent = t.addPatientText;
            document.getElementById('thName').textContent = t.thName;
            document.getElementById('thCondition').textContent = t.thCondition;
            document.getElementById('thMedication').textContent = t.thMedication;
            document.getElementById('thAppointment').textContent = t.thAppointment;
            document.getElementById('thFollowUp').textContent = t.thFollowUp;
            document.getElementById('thActions').textContent = t.thActions;
            document.getElementById('footerText').textContent = t.footerText;
            document.getElementById('labelName').textContent = t.labelName;
            document.getElementById('labelAge').textContent = t.labelAge;
            document.getElementById('labelCondition').textContent = t.labelCondition;
            document.getElementById('labelMedication').textContent = t.labelMedication;
            document.getElementById('labelAppointment').textContent = t.labelAppointment;
            document.getElementById('labelFollowUp').textContent = t.labelFollowUp;
            document.getElementById('labelNotes').textContent = t.labelNotes;
            document.getElementById('notes').placeholder = t.notesPlaceholder;
            document.getElementById('cancelBtn').textContent = t.cancelBtn;
            document.getElementById('savePatientText').textContent = t.savePatientText;
            document.getElementById('langText').textContent = t.langText;
            
            // تحديث عناوين الخدمات
            document.querySelectorAll('.service-title').forEach((el, index) => {
                el.textContent = t.serviceTitles[index];
            });
            
            // تحديث أوصاف الخدمات
            document.querySelectorAll('.service-desc').forEach((el, index) => {
                el.textContent = t.serviceDescriptions[index];
            });
            
            // تحديث اتجاه الصفحة
            document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.lang = lang;
            
            // إعادة تطبيق الوضع الداكن لتحديث النصوص
            applyDarkMode();
            
            // إعادة عرض المرضى لتحديث النصوص
            renderPatients();
        }

        // عرض المرضى في الجدول
        function renderPatients(patientsList = patients) {
            patientsTableBody.innerHTML = '';
            
            if (patientsList.length === 0) {
                const t = translations[currentLang];
                patientsTableBody.innerHTML = `
                    <tr>
                        <td colspan="6" class="empty-state">
                            <i class="${t.emptyState.icon}"></i>
                            <h3>${t.emptyState.title}</h3>
                            <p>${t.emptyState.description}</p>
                        </td>
                    </tr>
                `;
                return;
            }
            
            patientsList.forEach(patient => {
                const row = document.createElement('tr');
                const t = translations[currentLang];
                
                row.innerHTML = `
                    <td>
                        <strong>${patient.name}</strong>
                        ${patient.age ? `<br><small>${currentLang === 'ar' ? 'العمر: ' : 'Age: '}${patient.age}</small>` : ''}
                    </td>
                    <td>${patient.condition}</td>
                    <td>${patient.medication}</td>
                    <td>${formatDate(patient.appointmentDate)}</td>
                    <td>${formatDate(patient.followUpDate)}</td>
                    <td class="actions">
                        <button class="btn btn-primary edit-btn" data-id="${patient.id}">
                            <i class="fas fa-edit"></i> ${t.editBtn}
                        </button>
                        <button class="btn btn-danger delete-btn" data-id="${patient.id}">
                            <i class="fas fa-trash"></i> ${t.deleteBtn}
                        </button>
                    </td>
                `;
                patientsTableBody.appendChild(row);
            });
            
            // إضافة مستمعي الأحداث للأزرار
            document.querySelectorAll('.edit-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const patientId = parseInt(e.target.closest('.edit-btn').getAttribute('data-id'));
                    editPatient(patientId);
                });
            });
            
            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const patientId = parseInt(e.target.closest('.delete-btn').getAttribute('data-id'));
                    deletePatient(patientId);
                });
            });
        }

        // تنسيق التاريخ
        function formatDate(dateString) {
            if (!dateString) return currentLang === 'ar' ? "غير محدد" : "Not set";
            
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', options);
        }

        // فتح النموذج لإضافة مريض جديد
        function openAddPatientModal() {
            const t = translations[currentLang];
            modalTitle.textContent = t.modalTitles.add;
            patientForm.reset();
            patientIdInput.value = '';
            
            // تعيين التواريخ الافتراضية
            const today = new Date();
            const nextMonth = new Date(today);
            nextMonth.setMonth(today.getMonth() + 1);
            
            appointmentDateInput.value = today.toISOString().split('T')[0];
            followUpDateInput.value = nextMonth.toISOString().split('T')[0];
            
            patientModal.style.display = 'flex';
        }

        // فتح النموذج لتعديل مريض
        function editPatient(id) {
            const patient = patients.find(p => p.id === id);
            if (patient) {
                const t = translations[currentLang];
                modalTitle.textContent = t.modalTitles.edit;
                patientIdInput.value = patient.id;
                patientNameInput.value = patient.name;
                patientAgeInput.value = patient.age || '';
                patientConditionInput.value = patient.condition;
                patientMedicationInput.value = patient.medication;
                appointmentDateInput.value = patient.appointmentDate;
                followUpDateInput.value = patient.followUpDate;
                notesInput.value = patient.notes || '';
                patientModal.style.display = 'flex';
            }
        }

        // حذف مريض
        function deletePatient(id) {
            const t = translations[currentLang];
            if (confirm(t.deleteConfirm)) {
                patients = patients.filter(p => p.id !== id);
                saveToLocalStorage();
                renderPatients();
                
                // إشعار بصري
                showNotification(t.notifications.delete, 'danger');
            }
        }

        // حفظ البيانات في localStorage
        function saveToLocalStorage() {
            localStorage.setItem('clinicPatients', JSON.stringify(patients));
            
            // حفظ نسخة احتياطية لمدة 10 سنوات
            const backupData = {
                patients: patients,
                timestamp: new Date().toISOString(),
                expiry: new Date(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000).toISOString()
            };
            localStorage.setItem('clinicPatientsBackup', JSON.stringify(backupData));
        }

        // البحث عن المرضى
        function searchPatients() {
            const searchTerm = searchInput.value.toLowerCase();
            if (searchTerm.trim() === '') {
                renderPatients();
                return;
            }
            
            const filteredPatients = patients.filter(patient => 
                patient.name.toLowerCase().includes(searchTerm) ||
                patient.condition.toLowerCase().includes(searchTerm) ||
                patient.medication.toLowerCase().includes(searchTerm)
            );
            renderPatients(filteredPatients);
        }

        // إظهار الإشعارات
        function showNotification(message, type = 'success') {
            // إنشاء عنصر الإشعار
            const notification = document.createElement('div');
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 10px;
                color: white;
                font-weight: 600;
                z-index: 10000;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                animation: slideIn 0.3s ease;
                max-width: 400px;
            `;
            
            if (type === 'success') {
                notification.style.background = 'linear-gradient(135deg, var(--secondary-color), #1b5e20)';
            } else if (type === 'danger') {
                notification.style.background = 'linear-gradient(135deg, var(--accent-color), #b71c1c)';
            } else {
                notification.style.background = 'linear-gradient(135deg, var(--primary-color), #0d47a1)';
            }
            
            document.body.appendChild(notification);
            
            // إزالة الإشعار بعد 3 ثوان
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        }

        // إضافة أنماط للرسوم المتحركة للإشعارات
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        // إضافة مستمعي الأحداث
        addPatientBtn.addEventListener('click', openAddPatientModal);
        
        closeModal.addEventListener('click', () => {
            patientModal.style.display = 'none';
        });
        
        cancelBtn.addEventListener('click', () => {
            patientModal.style.display = 'none';
        });
        
        // النقر خارج النموذغ لإغلاقه
        window.addEventListener('click', (e) => {
            if (e.target === patientModal) {
                patientModal.style.display = 'none';
            }
        });
        
        // تقديم النموذج
        patientForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const patientData = {
                id: patientIdInput.value ? parseInt(patientIdInput.value) : Date.now(),
                name: patientNameInput.value,
                age: patientAgeInput.value ? parseInt(patientAgeInput.value) : null,
                condition: patientConditionInput.value,
                medication: patientMedicationInput.value,
                appointmentDate: appointmentDateInput.value,
                followUpDate: followUpDateInput.value,
                notes: notesInput.value
            };
            
            const t = translations[currentLang];
            
            if (patientIdInput.value) {
                // تعديل مريض موجود
                const index = patients.findIndex(p => p.id === parseInt(patientIdInput.value));
                if (index !== -1) {
                    patients[index] = patientData;
                    showNotification(t.notifications.edit, 'success');
                }
            } else {
                // إضافة مريض جديد
                patients.push(patientData);
                showNotification(t.notifications.add, 'success');
            }
            
            saveToLocalStorage();
            renderPatients();
            patientModal.style.display = 'none';
        });
        
        // البحث أثناء الكتابة
        searchInput.addEventListener('input', searchPatients);
        
        // تبديل الوضع الداكن
        themeToggle.addEventListener('click', () => {
            isDarkMode = !isDarkMode;
            applyDarkMode();
        });
        
        // تبديل اللغة
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            changeLanguage(currentLang);
        });

        // التهيئة الأولية
        function initializeApp() {
            // تحميل الإعدادات المحفوظة
            const savedLang = localStorage.getItem('language');
            if (savedLang) {
                currentLang = savedLang;
            }
            
            const savedDarkMode = localStorage.getItem('darkMode');
            if (savedDarkMode !== null) {
                isDarkMode = savedDarkMode === 'true';
            }
            
            // تطبيق الإعدادات
            changeLanguage(currentLang);
            applyDarkMode();
            renderPatients();
            
            // التحقق من وجود نسخة احتياطية واستعادتها إذا لزم الأمر
            const backupData = localStorage.getItem('clinicPatientsBackup');
            if (backupData) {
                const backup = JSON.parse(backupData);
                const expiryDate = new Date(backup.expiry);
                if (new Date() > expiryDate) {
                    localStorage.removeItem('clinicPatientsBackup');
                }
            }
            
            // إذا لم توجد بيانات حالية، تحقق من وجود نسخة احتياطية
            if (!localStorage.getItem('clinicPatients') && backupData) {
                const backup = JSON.parse(backupData);
                patients = backup.patients;
                saveToLocalStorage();
                renderPatients();
            }
        }

        // تشغيل التطبيق عند تحميل الصفحة
        window.addEventListener('load', initializeApp);