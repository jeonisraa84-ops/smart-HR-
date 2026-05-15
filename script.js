// =====================================================================
//  Smart University HR System — Main Script
// =====================================================================

import {
  loginUser,
  logoutUser,
  getCurrentUser,
  onAuthChange,
  getUserData,
  updateUserData,
  addRequest,
  getUserRequests,
  getAllRequests,
  updateRequestStatus,
  archiveRequest,
  recordAttendance,
  recordQRAttendance,
  getUserAttendance,
  getAllAttendance,
  sendMessage,
  getChatMessages,
  onMessagesUpdate,
  addNotification,
  getUserNotifications,
  markNotificationsRead,
  uploadFile,
  getArchive,
  serverTimestamp,
  getTrainingVideos,
  addTrainingVideo,
  updateTrainingVideo,
  deleteTrainingVideo,
  getTrainingVideoById,
  getUserProfile,
  getAllUsers
} from './firebase-config.js';

// =====================================================================
//  I18N - Internationalization
// =====================================================================
const I18N = {
  ar: {
    'brand.short': 'Smart HR',
    'home.title': 'نظام التسيير الذكي للموارد البشرية الجامعية',
    'home.welcome': 'مرحبا بكم في النظام الرقمي لإدارة الموارد البشرية',
    'home.userBtn': 'دخول المستخدمين',
    'home.userDesc': 'للمنتسبين إلى أحد المصالح',
    'home.staffBtn': 'دخول الإدارة',
    'home.staffDesc': 'بوابة موظفي المصالح',
    'home.guestBtn': 'دخول كضيف',
    'home.guestDesc': 'تصفح القوانين فقط',
    'common.back': 'عودة',
    'service.title': 'اختر مصلحتك',
    'service.sub': 'حدد المصلحة التي تنتمي إليها للمتابعة',
    'service.professors': 'مصلحة الأساتذة الجامعيين',
    'service.admin': 'مصلحة الموظفين الإداريين',
    'service.contractors': 'مصلحة الأعوان المتعاقدين',
    'login.title': 'تسجيل الدخول',
    'login.sub': 'أدخل بريدك الإلكتروني وكلمة المرور',
    'login.email': 'البريد الإلكتروني',
    'login.password': 'كلمة المرور',
    'login.submit': 'تسجيل الدخول',
    'login.loading': 'جاري تسجيل الدخول...',
    'login.success': 'تم تسجيل الدخول بنجاح',
    'staff.badge': 'بوابة الإدارة',
    'staff.title': 'دخول موظف المصالح',
    'staff.sub': 'للموظفين المخولين فقط',
    'nav.services': 'الخدمات',
    'nav.messages': 'المحادثة',
    'nav.laws': 'القوانين',
    'nav.learning': 'التكوين',
    'nav.documents': 'الوثائق',
    'nav.card': 'بطاقتي',
    'nav.admin': 'لوحة الإدارة',
    'nav.attendance': 'الحضور',
    'nav.logout': 'خروج',
    'tabs.services': 'الخدمات',
    'tabs.servicesSub': 'تقديم الطلبات الإدارية المختلفة',
    'tabs.messages': 'المحادثة',
    'tabs.messagesSub': 'تواصل مع موظفي المصالح',
    'tabs.laws': 'القوانين',
    'tabs.lawsSub': 'النصوص التشريعية والتنظيمية',
    'tabs.learning': 'التكوين',
    'tabs.learningSub': 'الدورات والتربصات المتاحة',
    'tabs.documents': 'الوثائق',
    'tabs.documentsSub': 'طلب وتحميل الوثائق الرسمية',
    'tabs.card': 'بطاقتي',
    'tabs.cardSub': 'بطاقة الموظف الشخصية مع QR',
    'tabs.admin': 'لوحة الإدارة',
    'tabs.adminSub': 'معالجة طلبات المنتسبين وإدارة المصالح',
    'tabs.attendance': 'الحضور',
    'tabs.attendanceSub': 'سجل الحضور والانصراف',
    'empty.learning.title': 'لا توجد دورات حاليا',
    'empty.learning.sub': 'سيتم نشر التكوينات والتربصات المتاحة هنا',
    'empty.admin.requests.title': 'لا توجد طلبات حاليا',
    'empty.admin.requests.sub': 'ستظهر طلبات المنتسبين هنا عند تقديمها',
    'empty.admin.archive.title': 'الأرشيف فارغ',
    'empty.admin.archive.sub': 'الطلبات المحذوفة ستخزن هنا تلقائيا',
    'empty.admin.messages.title': 'لا توجد محادثات حاليا',
    'empty.admin.messages.sub': 'ستظهر محادثات المنتسبين هنا',
    'empty.guest.title': 'هذا القسم غير متاح للضيوف',
    'empty.guest.sub': 'سجل الدخول للوصول إلى كافة الخدمات',
    'empty.myRequests.title': 'لم تقدم أي طلب بعد',
    'empty.myRequests.sub': 'اختر خدمة من القائمة أدناه لتقديم طلبك',
    'admin.requests': 'الطلبات',
    'admin.chats': 'المحادثات',
    'admin.services': 'المصالح',
    'admin.archive': 'الأرشيف',
    'admin.allServices': 'كل المصالح',
    'admin.approve': 'قبول',
    'admin.reject': 'رفض',
    'admin.delete': 'حذف',
    'admin.from': 'من',
    'admin.details': 'التفاصيل',
    'admin.urgency.urgent': 'عاجل',
    'admin.urgency.normal': 'عادي',
    'admin.processed': 'تمت المعالجة',
    'admin.archivedOn': 'أرشف بتاريخ',
    'law.source': 'المصدر',
    'law.definition': 'التعريف',
    'law.rights': 'الحقوق',
    'law.duties': 'الواجبات',
    'law.sanctions': 'العقوبات',
    'law.termination': 'إنهاء العقد',
    'law.article': 'المادة',
    'footer.credit': 'من تصميم قندسي منار إسراء',
    'svc.leaves.cat': 'طلبات الإجازات',
    'svc.certs.cat': 'طلبات الشهادات',
    'svc.admin.cat': 'الاستفسارات والطلبات الإدارية',
    'svc.leave_annual.title': 'إجازة سنوية',
    'svc.leave_annual.desc': 'طلب إجازة اعتيادية مدفوعة الأجر',
    'svc.leave_sick.title': 'إجازة مرضية',
    'svc.leave_sick.desc': 'طلب إجازة مرضية مع تقرير طبي',
    'svc.leave_special.title': 'إجازة استثنائية',
    'svc.leave_special.desc': 'ظروف خاصة أو طارئة',
    'svc.cert_work.title': 'شهادة عمل',
    'svc.cert_work.desc': 'إثبات الانتماء الوظيفي',
    'svc.cert_salary.title': 'شهادة الراتب',
    'svc.cert_salary.desc': 'استخراج كشف الراتب الشهري',
    'svc.cert_exp.title': 'شهادة خبرة',
    'svc.cert_exp.desc': 'إثبات سنوات الخبرة المهنية',
    'svc.inquiry.title': 'استفسار إداري',
    'svc.inquiry.desc': 'إرسال سؤال أو استفسار للإدارة',
    'svc.update_data.title': 'تعديل البيانات الشخصية',
    'svc.update_data.desc': 'تحديث المعلومات الشخصية',
    'svc.track_file.title': 'متابعة ملف إداري',
    'svc.track_file.desc': 'الاستعلام عن حالة ملف إداري',
    'svc.retirement.title': 'طلب تقاعد',
    'svc.retirement.desc': 'تقديم طلب الإحالة للتقاعد',
    'svc.contract_renewal.title': 'تجديد عقد',
    'svc.contract_renewal.desc': 'طلب تجديد عقد العمل',
    'svc.modal.details': 'تفاصيل الطلب',
    'svc.modal.detailsPlh': 'اكتب تفاصيل طلبك بوضوح...',
    'svc.modal.urgency': 'الأولوية',
    'svc.modal.normal': 'عادي',
    'svc.modal.urgent': 'عاجل',
    'svc.modal.submit': 'إرسال الطلب',
    'svc.myRequests': 'طلباتي',
    'svc.toast': 'تم إرسال طلبك بنجاح',
    'svc.deleteConfirm': 'هل تريد حذف هذا الطلب؟',
    'status.pending': 'قيد المراجعة',
    'status.approved': 'مقبول',
    'status.rejected': 'مرفوض',
    'notif.title': 'الإشعارات',
    'notif.empty': 'لا توجد إشعارات',
    'notif.approved': 'تمت الموافقة على طلبك',
    'notif.rejected': 'تم رفض طلبك',
    'notif.markRead': 'تحديد كمقروء',
    'chat.adminName': 'الإدارة',
    'chat.adminDesc': 'موظفو المصالح',
    'chat.online': 'متصل الآن',
    'chat.search': 'بحث...',
    'chat.today': 'اليوم',
    'chat.emptyHint': 'ابدأ محادثتك مع الإدارة...',
    'chat.inputPlh': 'اكتب رسالتك...',
    'chat.typing': 'يكتب الآن...',
    'chat.autoReply': 'تم استلام رسالتك، سيتواصل معك الموظف المختص في أقرب وقت.',
    'card.title': 'بطاقة الموظف',
    'card.name': 'الاسم',
    'card.position': 'المنصب',
    'card.department': 'القسم',
    'card.employeeId': 'رقم الموظف',
    'card.flip': 'اقلب البطاقة',
    'card.download': 'تحميل البطاقة',
    'card.changePhoto': 'تغيير الصورة',
    'attendance.checkIn': 'تسجيل الدخول',
    'attendance.checkOut': 'تسجيل الخروج',
    'attendance.history': 'سجل الحضور',
    'attendance.scanner': 'ماسح QR',
    'attendance.date': 'التاريخ',
    'attendance.in': 'الدخول',
    'attendance.out': 'الخروج',
    'attendance.duration': 'المدة',
    'attendance.late': 'التأخير',
    'attendance.present': 'حاضر',
    'attendance.absent': 'غائب',
    'doc.select': 'اختر نوع الوثيقة',
    'doc.generate': 'إنشاء الوثيقة',
    'doc.preview': 'معاينة',
    'doc.download': 'تحميل',
  },
  fr: {
    'brand.short': 'Smart HR',
    'home.title': 'Systeme Intelligent de Gestion des RH Universitaires',
    'home.welcome': 'Bienvenue dans le systeme numerique de gestion des RH',
    'home.userBtn': 'Acces Utilisateurs',
    'home.userDesc': 'Pour les affilies a un service',
    'home.staffBtn': 'Acces Administration',
    'home.staffDesc': 'Portail des employes des services',
    'home.guestBtn': 'Acces Invite',
    'home.guestDesc': 'Consulter les lois uniquement',
    'common.back': 'Retour',
    'service.title': 'Choisissez votre service',
    'service.sub': 'Selectionnez le service auquel vous appartenez',
    'service.professors': 'Service des Enseignants Universitaires',
    'service.admin': 'Service des Employes Administratifs',
    'service.contractors': 'Service des Agents Contractuels',
    'login.title': 'Connexion',
    'login.sub': 'Saisissez votre e-mail et mot de passe',
    'login.email': 'E-mail',
    'login.password': 'Mot de passe',
    'login.submit': 'Se connecter',
    'login.loading': 'Connexion en cours...',
    'login.success': 'Connexion reussie',
    'staff.badge': 'Portail Administration',
    'staff.title': 'Connexion personnel des services',
    'staff.sub': 'Reserve au personnel autorise',
    'nav.services': 'Services',
    'nav.messages': 'Messages',
    'nav.laws': 'Lois',
    'nav.learning': 'Formation',
    'nav.documents': 'Documents',
    'nav.card': 'Ma Carte',
    'nav.admin': 'Tableau admin',
    'nav.attendance': 'Presence',
    'nav.logout': 'Deconnexion',
    'footer.credit': 'Concu par Guendsi Manar Israa',
  },
  en: {
    'brand.short': 'Smart HR',
    'home.title': 'Smart University HR Management System',
    'home.welcome': 'Welcome to the digital HR management system',
    'home.userBtn': 'User Login',
    'home.userDesc': 'For members of a service',
    'home.staffBtn': 'Admin Login',
    'home.staffDesc': 'Service staff portal',
    'home.guestBtn': 'Guest Access',
    'home.guestDesc': 'Browse laws only',
    'common.back': 'Back',
    'service.title': 'Choose your service',
    'service.sub': 'Select the service you belong to',
    'service.professors': 'University Professors Service',
    'service.admin': 'Administrative Staff Service',
    'service.contractors': 'Contractual Agents Service',
    'login.title': 'Sign In',
    'login.sub': 'Enter your email and password',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.submit': 'Sign In',
    'login.loading': 'Signing in...',
    'login.success': 'Login successful',
    'staff.badge': 'Admin Portal',
    'staff.title': 'Service Staff Login',
    'staff.sub': 'For authorized staff only',
    'nav.services': 'Services',
    'nav.messages': 'Messages',
    'nav.laws': 'Laws',
    'nav.learning': 'Training',
    'nav.documents': 'Documents',
    'nav.card': 'My Card',
    'nav.admin': 'Admin Panel',
    'nav.attendance': 'Attendance',
    'nav.logout': 'Logout',
    'footer.credit': 'Designed by Guendsi Manar Israa',
  },
};

// =====================================================================
//  LAW DATA
// =====================================================================
const LAWS = {
  professors: {
    tone: 'purple',
    title: { ar: 'مصلحة الأساتذة الجامعيين', fr: 'Service des Enseignants Universitaires', en: 'University Professors Service' },
    source: { ar: 'المرسوم التنفيذي رقم 08-130 + تنظيم التعليم العالي', fr: 'Decret executif 08-130 + Reglementation enseignement superieur', en: 'Executive Decree 08-130 + Higher Education Regulation' },
    definition: { ar: 'الأستاذ الجامعي هو إطار مكلف بالتدريس، البحث العلمي، التأطير، والمشاركة في تسيير المؤسسة الجامعية.', fr: 'L enseignant universitaire est un cadre charge de l enseignement, de la recherche scientifique, de l encadrement et de la participation a la gestion de l etablissement universitaire.', en: 'The university professor is a cadre in charge of teaching, scientific research, supervision, and participation in the management of the university institution.' },
    rights: [
      { n: 1, title: { ar: 'الراتب', fr: 'Salaire', en: 'Salary' }, body: { ar: 'راتب شهري قار — تعويضات عن التدريس — تعويضات عن البحث العلمي — منح خاصة.', fr: 'Salaire mensuel fixe — Indemnites enseignement — Indemnites recherche — Primes speciales.', en: 'Fixed monthly salary — Teaching allowances — Research allowances — Special bonuses.' } },
      { n: 2, title: { ar: 'الترقية', fr: 'Promotion', en: 'Promotion' }, body: { ar: 'تتم وفق نظام الدرجات — تعتمد على الأقدمية والإنتاج العلمي.', fr: 'Selon le systeme de grades — Basee sur l anciennete et la production scientifique.', en: 'Based on grading system — Depends on seniority and scientific production.' } },
      { n: 3, title: { ar: 'البحث العلمي', fr: 'Recherche Scientifique', en: 'Scientific Research' }, body: { ar: 'حق نشر المقالات — المشاركة في المؤتمرات — قيادة فرق البحث.', fr: 'Droit de publier — Participer aux conferences — Diriger des equipes de recherche.', en: 'Right to publish — Participate in conferences — Lead research teams.' } },
    ],
    duties: [
      { n: 4, title: { ar: 'التدريس', fr: 'Enseignement', en: 'Teaching' }, body: { ar: 'الالتزام بالحضور — احترام البرنامج.', fr: 'Assiduite — Respect du programme.', en: 'Attendance commitment — Respect of curriculum.' } },
      { n: 5, title: { ar: 'الأخلاقيات', fr: 'Ethique', en: 'Ethics' }, body: { ar: 'احترام الطلبة — النزاهة العلمية.', fr: 'Respect des etudiants — Integrite scientifique.', en: 'Respect for students — Scientific integrity.' } },
    ],
    sanctions: { ar: ['إنذار', 'توبيخ', 'توقيف', 'عزل في الحالات الخطيرة'], fr: ['Avertissement', 'Blame', 'Suspension', 'Revocation'], en: ['Warning', 'Reprimand', 'Suspension', 'Dismissal in serious cases'] },
  },
  admin: {
    tone: 'green',
    title: { ar: 'مصلحة الموظفين الإداريين', fr: 'Service des Employes Administratifs', en: 'Administrative Staff Service' },
    source: { ar: 'القانون الأساسي العام للوظيفة العمومية (06-03)', fr: 'Statut General de la Fonction Publique (06-03)', en: 'General Statute of Public Service (06-03)' },
    definition: { ar: 'الموظف الإداري هو شخص يشغل منصبا في الإدارة العمومية ويؤدي مهام تنظيمية.', fr: 'L employe administratif occupe un poste dans l administration publique et accomplit des taches organisationnelles.', en: 'The administrative employee holds a position in public administration and performs organizational tasks.' },
    rights: [
      { n: 1, title: { ar: 'الراتب', fr: 'Salaire', en: 'Salary' }, body: { ar: 'راتب شهري — منح وتعويضات.', fr: 'Salaire mensuel — Primes et indemnites.', en: 'Monthly salary — Bonuses and allowances.' } },
      { n: 2, title: { ar: 'الترقية', fr: 'Promotion', en: 'Promotion' }, body: { ar: 'ترقية دورية — حسب الأقدمية — حسب الكفاءة.', fr: 'Promotion periodique — Selon l anciennete — Selon la competence.', en: 'Periodic promotion — Based on seniority — Based on competence.' } },
    ],
    duties: [
      { n: 3, title: { ar: 'الانضباط', fr: 'Discipline', en: 'Discipline' }, body: { ar: 'احترام الوقت — الالتزام بالحضور.', fr: 'Respect des horaires — Assiduite.', en: 'Respect of schedule — Attendance commitment.' } },
      { n: 4, title: { ar: 'السرية', fr: 'Confidentialite', en: 'Confidentiality' }, body: { ar: 'عدم تسريب المعلومات.', fr: 'Ne pas divulguer les informations.', en: 'Do not leak information.' } },
    ],
    sanctions: { ar: ['إنذار', 'توبيخ', 'توقيف', 'عزل'], fr: ['Avertissement', 'Blame', 'Suspension', 'Revocation'], en: ['Warning', 'Reprimand', 'Suspension', 'Dismissal'] },
  },
  contractors: {
    tone: 'amber',
    title: { ar: 'مصلحة الأعوان المتعاقدين', fr: 'Service des Agents Contractuels', en: 'Contractual Agents Service' },
    source: { ar: 'قانون العمل + العقود', fr: 'Code du travail + Contrats', en: 'Labor Law + Contracts' },
    definition: { ar: 'العون المتعاقد هو عامل يعمل بعقد داخل المؤسسة.', fr: 'L agent contractuel est un travailleur operant sous contrat au sein de l etablissement.', en: 'The contractual agent is a worker operating under contract within the institution.' },
    rights: [
      { n: 1, title: { ar: 'الراتب', fr: 'Salaire', en: 'Salary' }, body: { ar: 'راتب حسب العقد.', fr: 'Salaire selon le contrat.', en: 'Salary according to the contract.' } },
      { n: 2, title: { ar: 'التجديد', fr: 'Renouvellement', en: 'Renewal' }, body: { ar: 'إمكانية تجديد العقد.', fr: 'Possibilite de renouveler le contrat.', en: 'Possibility of contract renewal.' } },
    ],
    duties: [
      { n: 3, title: { ar: 'احترام العقد', fr: 'Respect du Contrat', en: 'Respect of the Contract' }, body: { ar: 'الالتزام ببنوده.', fr: 'Respect de ses clauses.', en: 'Adherence to its clauses.' } },
    ],
    termination: [
      { n: 4, title: { ar: 'حالات إنهاء العقد', fr: 'Cas de Fin de Contrat', en: 'Termination Cases' }, body: { ar: 'انتهاء المدة — قرار إداري — مخالفة الشروط.', fr: 'Expiration de la duree — Decision administrative — Violation des conditions.', en: 'Expiration of duration — Administrative decision — Violation of terms.' } },
    ],
  },
};

// =====================================================================
//  STATE MANAGEMENT
// =====================================================================
const STATE_KEY = 'smart-hr-state-v5';
const DEFAULT_STATE = {
  language: 'ar',
  theme: 'light',
  user: null,
  selectedService: null,
  activeTab: 'services',
  adminTab: 'requests',
  adminFilter: 'all',
};
let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch { return { ...DEFAULT_STATE }; }
}

function saveState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch {}
}

function t(key) {
  return (I18N[state.language] || I18N.ar)[key] ?? key;
}

// =====================================================================
//  THEME & LANGUAGE
// =====================================================================
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.querySelector('.theme-icon');
  if (icon) icon.textContent = theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
}

function applyLanguage(lang) {
  state.language = lang;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  updateLiveTime();
  if (state.user) renderDashboard();
}

// =====================================================================
//  LIVE TIME
// =====================================================================
function updateLiveTime() {
  const el = document.getElementById('liveTime');
  if (!el) return;
  const now = new Date();
  const locale = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-US' }[state.language] || 'ar-DZ';
  el.textContent = `${now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' })} - ${now.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })}`;
}
setInterval(updateLiveTime, 1000);

// =====================================================================
//  ROUTING
// =====================================================================
function showPage(name) {
  console.log('[App] Showing page:', name);
  document.querySelectorAll('.page').forEach(p => { p.hidden = p.dataset.page !== name; });
  if (name === 'login') {
    const badge = document.getElementById('loginServiceBadge');
    if (badge && state.selectedService) badge.textContent = t('service.' + state.selectedService);
  }
  if (name === 'dashboard') {
    renderDashboard();
    updateSidebarProfile();
  }
}

// =====================================================================
//  SVG HELPERS
// =====================================================================
function svg(path) { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${path}</svg>`; }
const ICONS = {
  file:    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  msg:     '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  book:    '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  shield:  '<path d="M12 1L3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5z"/>',
  lock:    '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  chev:    '<path d="M6 9l6 6 6-6"/>',
  inbox:   '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  bell:    '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  archive: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>',
  trash:   '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>',
  qr:      '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="3" height="3"/>',
  card:    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2"/><path d="M7 16h10"/>',
};

function emptyState(iconKey, title, sub) {
  return `<div class="empty"><div class="empty-icon">${svg(ICONS[iconKey] || ICONS.file)}</div><h4>${title}</h4><p>${sub}</p></div>`;
}

// =====================================================================
//  DATE / TIME HELPERS
// =====================================================================
function nowDate() {
  const locale = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-US' }[state.language] || 'ar-DZ';
  return new Date().toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
}
// Extract a human-readable display name from email or stored name
function friendlyName(nameOrEmail) {
  if (!nameOrEmail) return '';
  // If it contains @ it's likely an email — take the part before @
  if (nameOrEmail.includes('@')) {
    return nameOrEmail.split('@')[0].replace(/[._\-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  return nameOrEmail;
}

function nowTime() {
  const locale = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-US' }[state.language] || 'ar-DZ';
  return new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hour12: false });
}
function escapeHtml(text) { const d = document.createElement('div'); d.textContent = String(text); return d.innerHTML; }
function scrollToBottom(el) { requestAnimationFrame(() => { el.scrollTop = el.scrollHeight; }); }

function getStatusLabel(s) { return t('status.' + s) || s; }

// =====================================================================
//  AUTHENTICATION - FIREBASE
// =====================================================================
async function doLogin(role, service, email, password, isStaff = false) {
  console.log('[App] doLogin called:', { role, service, email, isStaff });
  
  // Show loading
  const loadingEl = document.getElementById(isStaff ? 'staffLoginLoading' : 'loginLoading');
  const errorEl = document.getElementById(isStaff ? 'staffLoginError' : 'loginError');
  const submitBtn = document.getElementById(isStaff ? 'staffLoginBtn' : 'loginBtn');
  
  if (loadingEl) loadingEl.hidden = false;
  if (errorEl) errorEl.hidden = true;
  if (submitBtn) submitBtn.disabled = true;
  
  try {
    const result = await loginUser(email, password);
    console.log('[App] Login result:', result);
    
    if (result.success) {
      // Login successful
      state.user = {
        uid: result.user.uid,
        email: result.user.email,
        name: result.user.name || result.user.email,
        role: result.user.role || (isStaff ? 'staff' : 'user'),
        service: result.user.service || service,
        position: result.user.position || '',
        department: result.user.department || '',
        photoURL: result.user.photoURL || null,
        qrCode: result.user.qrCode || generateQRCode(result.user.uid),
        permissions: result.user.permissions || []
      };
      state.selectedService = result.user.service || service;
      state.activeTab = state.user.role === 'guest' ? 'laws' : state.user.role === 'staff' ? 'admin' : 'services';
      saveState();
      
      showToast(t('login.success'), 'success');
      
      // Navigate to dashboard
      console.log('[App] Navigating to dashboard...');
      setTimeout(() => {
        showPage('dashboard');
      }, 500);
      
    } else {
      // Login failed
      console.log('[App] Login failed:', result.errorMessage);
      if (errorEl) {
        errorEl.textContent = result.errorMessage;
        errorEl.hidden = false;
      }
    }
  } catch (error) {
    console.error('[App] Login error:', error);
    if (errorEl) {
      errorEl.textContent = 'حدث خطأ غير متوقع';
      errorEl.hidden = false;
    }
  } finally {
    if (loadingEl) loadingEl.hidden = true;
    if (submitBtn) submitBtn.disabled = false;
  }
}

function doGuestLogin() {
  console.log('[App] Guest login');
  state.user = { role: 'guest', service: null, email: '', name: 'ضيف' };
  state.activeTab = 'laws';
  saveState();
  showPage('dashboard');
}

async function doLogout() {
  console.log('[App] Logging out');
  await logoutUser();
  state.user = null;
  state.selectedService = null;
  state.activeTab = 'services';
  saveState();
  showPage('home');
}

function generateQRCode(uid) {
  return `QR_${uid}_${Date.now()}`;
}

// =====================================================================
//  SIDEBAR PROFILE
// =====================================================================
function updateSidebarProfile() {
  const profileSection = document.getElementById('sidebarProfile');
  const svcLabel = document.getElementById('sidebarUserService');
  
  if (!state.user) {
    if (profileSection) profileSection.hidden = true;
    return;
  }
  
  if (profileSection) {
    profileSection.hidden = state.user.role === 'guest';
  }
  
  const profileName = document.getElementById('profileName');
  const profileRole = document.getElementById('profileRole');
  const profileInitial = document.getElementById('profileInitial');
  
  const displayName = friendlyName(state.user.name || state.user.email || '');
  if (profileName) profileName.textContent = displayName || state.user.email;
  if (profileRole) profileRole.textContent = state.user.position || t('service.' + state.user.service);
  
  // Show photo in sidebar if available
  const avatarImg = document.getElementById('profileAvatarImg');
  if (avatarImg && profileInitial) {
    if (state.user.photoURL) {
      avatarImg.src = state.user.photoURL;
      avatarImg.style.display = 'block';
      profileInitial.style.display = 'none';
    } else {
      avatarImg.style.display = 'none';
      profileInitial.style.display = 'flex';
      profileInitial.textContent = (displayName || 'م').charAt(0).toUpperCase();
    }
  } else if (profileInitial) {
    profileInitial.textContent = (displayName || 'م').charAt(0).toUpperCase();
  }
  
  if (svcLabel) {
    if (state.user.role === 'guest') svcLabel.textContent = t('home.guestBtn');
    else if (state.user.role === 'staff') svcLabel.textContent = t('staff.badge');
    else if (state.user.service) svcLabel.textContent = t('service.' + state.user.service);
    else svcLabel.textContent = '';
  }
  
  // Show/hide admin navigation
  const adminBtn = document.getElementById('adminNavBtn');
  const attendanceBtn = document.getElementById('attendanceNavBtn');
  const docsBtn = document.getElementById('documentsNavBtn');
  if (adminBtn) adminBtn.hidden = state.user.role !== 'staff';
  if (attendanceBtn) attendanceBtn.hidden = state.user.role !== 'staff';
  // Documents tab only visible for staff/admin
  if (docsBtn) docsBtn.hidden = state.user.role !== 'staff';
}

// =====================================================================
//  DASHBOARD
// =====================================================================
function renderDashboard() {
  const u = state.user;
  if (!u) return;
  
  updateSidebarProfile();
  
  document.querySelectorAll('.side-link').forEach(b => b.classList.toggle('active', b.dataset.tab === state.activeTab));
  document.querySelectorAll('#sideNav [data-i18n], #logoutBtn [data-i18n], .sidebar-brand [data-i18n]')
    .forEach(el => { el.textContent = t(el.dataset.i18n); });
  
  const main = document.getElementById('dashContent');
  if (!main) return;
  
  // Guests only see laws
  if (u.role === 'guest' && !['laws', 'learning'].includes(state.activeTab)) {
    main.innerHTML = `
      <h2 class="dash-h1">${t('tabs.' + state.activeTab)}</h2>
      <p class="dash-sub">${t('tabs.' + state.activeTab + 'Sub')}</p>
      <div class="panel">${emptyState('lock', t('empty.guest.title'), t('empty.guest.sub'))}</div>`;
    return;
  }
  
  switch (state.activeTab) {
    case 'services': renderServices(main); break;
    case 'messages': renderMessages(main); break;
    case 'laws': renderLaws(main); break;
    case 'learning': renderLearning(main); break;
    case 'documents': renderDocuments(main); break;
    case 'card': renderEmployeeCard(main); break;
    case 'admin': renderAdmin(main); break;
    case 'attendance': renderAttendance(main); break;
    default: renderServices(main);
  }
}

// =====================================================================
//  SERVICES TAB
// =====================================================================
const SERVICE_CATEGORIES = [
  { id: 'leaves', icon: '\uD83C\uDFD6\uFE0F', titleKey: 'svc.leaves.cat', tone: 'blue', items: [
    { id: 'leave_annual', icon: '\uD83D\uDCC5', titleKey: 'svc.leave_annual.title', descKey: 'svc.leave_annual.desc' },
    { id: 'leave_sick', icon: '\uD83C\uDFE5', titleKey: 'svc.leave_sick.title', descKey: 'svc.leave_sick.desc' },
    { id: 'leave_special', icon: '\u2B50', titleKey: 'svc.leave_special.title', descKey: 'svc.leave_special.desc' },
  ]},
  { id: 'certs', icon: '\uD83D\uDCC4', titleKey: 'svc.certs.cat', tone: 'green', items: [
    { id: 'cert_work', icon: '\uD83D\uDCCB', titleKey: 'svc.cert_work.title', descKey: 'svc.cert_work.desc' },
    { id: 'cert_salary', icon: '\uD83D\uDCB0', titleKey: 'svc.cert_salary.title', descKey: 'svc.cert_salary.desc' },
    { id: 'cert_exp', icon: '\uD83C\uDF93', titleKey: 'svc.cert_exp.title', descKey: 'svc.cert_exp.desc' },
  ]},
  { id: 'admin_req', icon: '\u2753', titleKey: 'svc.admin.cat', tone: 'amber', items: [
    { id: 'inquiry', icon: '\uD83D\uDCAC', titleKey: 'svc.inquiry.title', descKey: 'svc.inquiry.desc' },
    { id: 'update_data', icon: '\u270F\uFE0F', titleKey: 'svc.update_data.title', descKey: 'svc.update_data.desc' },
    { id: 'retirement', icon: '\uD83C\uDFE0', titleKey: 'svc.retirement.title', descKey: 'svc.retirement.desc' },
    { id: 'contract_renewal', icon: '\uD83D\uDCDD', titleKey: 'svc.contract_renewal.title', descKey: 'svc.contract_renewal.desc' },
  ]},
];

async function renderServices(host) {
  const myReqs = state.user?.uid ? await getUserRequests(state.user.uid) : [];
  
  const myReqsHTML = myReqs.length > 0 ? `
    <div class="panel">
      <h3 class="requests-track-title">${t('svc.myRequests')}</h3>
      <div class="requests-list">
        ${myReqs.map(r => `
          <div class="request-item">
            <div class="request-item-icon">${r.icon}</div>
            <div class="request-item-info">
              <strong>${escapeHtml(r.title)}</strong>
              <span class="request-item-date">${formatDate(r.createdAt)}</span>
            </div>
            <span class="request-badge badge-${r.status}">${getStatusLabel(r.status)}</span>
            <button class="req-delete-btn" data-del-id="${r.id}" title="${t('admin.delete')}">
              ${svg(ICONS.trash)}
            </button>
          </div>`).join('')}
      </div>
    </div>` : `<div class="panel">${emptyState('inbox', t('empty.myRequests.title'), t('empty.myRequests.sub'))}</div>`;

  const catsHTML = SERVICE_CATEGORIES.map(cat => `
    <div class="service-category">
      <div class="service-category-head">
        <span class="service-cat-icon">${cat.icon}</span>
        <h3 class="service-cat-title">${t(cat.titleKey)}</h3>
      </div>
      <div class="service-items-grid">
        ${cat.items.map(item => `
          <button class="service-item-card tone-${cat.tone}"
            data-svc-id="${item.id}" data-svc-title="${escapeHtml(t(item.titleKey))}" data-svc-icon="${item.icon}">
            <div class="service-item-icon">${item.icon}</div>
            <div class="service-item-body">
              <strong>${t(item.titleKey)}</strong>
              <span>${t(item.descKey)}</span>
            </div>
            <div class="service-item-arrow">${svg('<path d="M9 18l-6-6 6-6"/>')}</div>
          </button>`).join('')}
      </div>
    </div>`).join('');

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.services')}</h2>
    <p class="dash-sub">${t('tabs.servicesSub')}</p>
    ${myReqsHTML}
    <div class="services-categories">${catsHTML}</div>
    <div class="service-modal" id="svcModal" hidden>
      <div class="service-modal-overlay" id="svcOverlay"></div>
      <div class="service-modal-box">
        <div class="service-modal-header">
          <span class="modal-icon" id="svcModalIcon"></span>
          <h3 id="svcModalTitle"></h3>
          <button class="modal-close" id="svcModalClose">\u2715</button>
        </div>
        <form class="service-modal-form" id="svcForm" autocomplete="off">
          <label>
            <span>${t('svc.modal.details')}</span>
            <textarea name="details" rows="4" placeholder="${t('svc.modal.detailsPlh')}" required></textarea>
          </label>
          <label>
            <span>${t('svc.modal.urgency')}</span>
            <select name="urgency">
              <option value="normal">${t('svc.modal.normal')}</option>
              <option value="urgent">${t('svc.modal.urgent')}</option>
            </select>
          </label>
          <button type="submit" class="btn-primary">${t('svc.modal.submit')}</button>
        </form>
      </div>
    </div>`;

  // Delete request handler
  host.querySelectorAll('[data-del-id]').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm(t('svc.deleteConfirm'))) return;
      await archiveRequest(btn.dataset.delId);
      renderServices(host);
    });
  });

  // Open service modal
  host.querySelectorAll('[data-svc-id]').forEach(btn => {
    btn.addEventListener('click', () => openServiceModal(host, btn.dataset.svcTitle, btn.dataset.svcIcon));
  });
}

function openServiceModal(host, title, icon) {
  const modal = host.querySelector('#svcModal');
  const overlay = host.querySelector('#svcOverlay');
  const closeBtn = host.querySelector('#svcModalClose');
  const form = host.querySelector('#svcForm');
  
  host.querySelector('#svcModalIcon').textContent = icon;
  host.querySelector('#svcModalTitle').textContent = title;
  modal.hidden = false;
  
  const close = () => { modal.hidden = true; form.reset(); };
  overlay.onclick = close;
  closeBtn.onclick = close;
  
  form.onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    
    await addRequest({
      userId: state.user?.uid || '',
      userName: friendlyName(state.user?.name || state.user?.email || ''),
      userEmail: state.user?.email || '',
      userService: state.user?.service || '',
      title,
      icon,
      details: fd.get('details'),
      urgency: fd.get('urgency'),
    });
    
    close();
    showToast(t('svc.toast'), 'success');
    renderServices(host);
  };
}

// =====================================================================
//  MESSAGES TAB
// =====================================================================
let _chatUnsubscribe = null;

function renderMessages(host) {
  const userId = state.user?.uid || 'user';
  const userName = friendlyName(state.user?.name || state.user?.email || 'مستخدم');
  const userService = state.user?.service || '';
  const userPhoto = state.user?.photoURL || '';
  const userPosition = state.user?.position || '';

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.messages')}</h2>
    <p class="dash-sub">${t('tabs.messagesSub')}</p>
    <div class="chat-layout">
      <div class="chat-sidebar">
        <div class="chat-search"><input type="text" placeholder="${t('chat.search')}" readonly></div>
        <div class="chat-contacts">
          <div class="chat-contact active">
            <div class="chat-avatar admin-avatar">${svg(ICONS.shield)}</div>
            <div class="chat-contact-info">
              <strong>${t('chat.adminName')}</strong>
              <span>${t('chat.adminDesc')}</span>
            </div>
            <span class="chat-online-dot"></span>
          </div>
        </div>
      </div>
      <div class="chat-window">
        <div class="chat-header">
          <div class="chat-avatar admin-avatar">${svg(ICONS.shield)}</div>
          <div class="chat-header-info">
            <strong>${t('chat.adminName')}</strong>
            <span class="chat-status-online">${t('chat.online')}</span>
          </div>
        </div>
        <div class="chat-messages" id="chatMsgs">
          <div class="chat-loading-msgs" style="text-align:center;padding:40px;color:var(--muted);">
            <div class="spinner" style="margin:0 auto 8px;"></div>
            <p>جاري تحميل الرسائل...</p>
          </div>
        </div>
        <div class="chat-input-bar">
          <textarea id="chatInput" class="chat-input" rows="1" placeholder="${t('chat.inputPlh')}" maxlength="1000"></textarea>
          <button class="chat-send-btn" id="chatSend" type="button">
            ${svg('<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>')}
          </button>
        </div>
      </div>
    </div>`;

  const box = host.querySelector('#chatMsgs');
  const input = host.querySelector('#chatInput');
  const sendBtn = host.querySelector('#chatSend');

  function buildMsgHTML(msg) {
    const isSent = msg.fromUserId === userId;
    const senderName = friendlyName(msg.fromUserName) || (isSent ? userName : t('chat.adminName'));
    const senderService = msg.fromUserService ? ` - ${t('service.' + msg.fromUserService)}` : '';
    const senderLabel = isSent
      ? `${escapeHtml(senderName)}${senderService}`
      : escapeHtml(senderName);
    const photoUrl = isSent ? userPhoto : (msg.fromUserPhoto || '');
    const initial = (senderName || 'م').charAt(0).toUpperCase();
    const avatarHTML = photoUrl
      ? `<img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(senderName)}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;">`
      : `<div style="width:32px;height:32px;border-radius:50%;background:var(--primary,#6366f1);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;">${initial}</div>`;
    let timeStr = '';
    if (msg.createdAt) {
      try {
        const d = msg.createdAt.toDate ? msg.createdAt.toDate() : new Date(msg.createdAt);
        timeStr = d.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit', hour12: false });
      } catch { timeStr = nowTime(); }
    } else {
      timeStr = nowTime();
    }
    return `
      <div class="msg-bubble ${isSent ? 'msg-sent' : 'msg-received'}" style="display:flex;align-items:flex-start;gap:8px;${isSent ? 'flex-direction:row-reverse;' : ''}">
        <div style="flex-shrink:0;">${avatarHTML}</div>
        <div style="max-width:calc(100% - 48px);">
          <div class="msg-sender" style="font-size:11px;color:var(--muted,#888);margin-bottom:4px;${isSent ? 'text-align:right;' : ''}">${senderLabel}</div>
          <div class="msg-text" style="${isSent ? 'background:var(--primary,#6366f1);color:#fff;' : ''}">${escapeHtml(msg.text)}</div>
          <div class="msg-meta" style="${isSent ? 'text-align:right;' : ''}"><span class="msg-time">${timeStr}</span></div>
        </div>
      </div>`;
  }

  // Unsubscribe previous listener
  if (_chatUnsubscribe) { try { _chatUnsubscribe(); } catch {} _chatUnsubscribe = null; }

  // Subscribe to real-time messages
  try {
    _chatUnsubscribe = onMessagesUpdate(userId, 'admin', (messages) => {
      box.innerHTML = '';
      if (messages.length === 0) {
        box.innerHTML = `<div class="chat-empty-state"><div class="chat-empty-icon">💬</div><p>${t('chat.emptyHint')}</p></div>`;
      } else {
        messages.forEach(msg => {
          box.insertAdjacentHTML('beforeend', buildMsgHTML(msg));
        });
        scrollToBottom(box);
      }
    });
  } catch(e) {
    box.innerHTML = `<div class="chat-empty-state"><div class="chat-empty-icon">💬</div><p>${t('chat.emptyHint')}</p></div>`;
  }

  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  });

  async function send() {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    input.style.height = 'auto';
    sendBtn.disabled = true;
    try {
      await sendMessage(userId, 'admin', text, userName, userService, userPhoto);
    } catch(e) {
      showToast('تعذر إرسال الرسالة', 'error');
    }
    sendBtn.disabled = false;
  }

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
}

// =====================================================================
//  LAWS TAB
// =====================================================================
function renderLaws(host) {
  const u = state.user;
  const keys = (u.role === 'user' && u.service) ? [u.service] : ['professors', 'admin', 'contractors'];
  
  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.laws')}</h2>
    <p class="dash-sub">${t('tabs.lawsSub')}</p>
    ${keys.map(lawCategory).join('')}`;
  
  host.querySelectorAll('.law-section-head').forEach(h => 
    h.addEventListener('click', () => h.parentElement.classList.toggle('open'))
  );
}

function lawCategory(key) {
  const law = LAWS[key];
  const lang = state.language;
  
  let blocks = articleSection('rights', t('law.rights'), law.rights, lang);
  blocks += articleSection('duties', t('law.duties'), law.duties, lang);
  
  if (law.sanctions) {
    const items = law.sanctions[lang] || law.sanctions.ar;
    blocks += `
      <div class="law-section">
        <button class="law-section-head law-section-sanctions">
          <span>\u2696\uFE0F ${t('law.sanctions')}</span>
          <span class="law-count">${items.length}</span>
          <span class="chev">${svg(ICONS.chev)}</span>
        </button>
        <div class="law-articles">
          ${items.map((s, i) => `
            <div class="law-article">
              <div class="law-article-meta">
                <span class="law-article-num">${i + 1}</span>
                <span class="law-article-title">${s}</span>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }
  
  if (law.termination) {
    blocks += articleSection('sanctions', t('law.termination'), law.termination, lang);
  }
  
  return `
    <div class="law-cat law-cat-${law.tone}">
      <div class="law-cat-head">
        <div class="law-cat-icon">${svg(ICONS.book)}</div>
        <div class="law-cat-info">
          <h3>${law.title[lang]}</h3>
          <span class="law-source">${t('law.source')}: ${law.source[lang]}</span>
        </div>
      </div>
      <div class="law-definition">
        <strong>${t('law.definition')}</strong>
        ${law.definition[lang]}
      </div>
      ${blocks}
    </div>`;
}

function articleSection(kind, label, articles, lang) {
  const cls = { rights: 'law-section-rights', duties: 'law-section-duties' }[kind] || 'law-section-sanctions';
  const sym = { rights: '\uD83D\uDFE2', duties: '\uD83D\uDD34' }[kind] || '\u2696\uFE0F';
  
  return `
    <div class="law-section">
      <button class="law-section-head ${cls}">
        <span>${sym} ${label}</span>
        <span class="law-count">${articles.length}</span>
        <span class="chev">${svg(ICONS.chev)}</span>
      </button>
      <div class="law-articles">
        ${articles.map(a => `
          <div class="law-article">
            <div class="law-article-meta">
              <span class="law-article-num">${t('law.article')} ${a.n}</span>
              <span class="law-article-title">${a.title[lang]}</span>
            </div>
            <div class="law-article-body">${a.body[lang]}</div>
          </div>`).join('')}
      </div>
    </div>`;
}

// =====================================================================
//  LEARNING TAB - Training courses managed by admin only
// =====================================================================
async function renderLearning(host) {
  const isAdmin = state.user?.role === 'staff';
  
  // Fetch training courses from Firestore
  let courses = [];
  try {
    courses = await getTrainingVideos() || [];
  } catch (e) {
    console.log('[App] Error loading courses:', e);
  }
  
  // Admin controls for adding courses
  const adminControls = isAdmin ? `
    <div class="admin-learning-controls">
      <button class="btn-primary" onclick="openAddCourseModal()">
        ${svg(ICONS.file)} إضافة دورة تكوينية
      </button>
    </div>` : '';
  
  // Render courses or empty state
  const coursesHTML = courses.length > 0 ? `
    <div class="learning-grid">
      ${courses.map(course => `
        <div class="learning-card" data-course-id="${course.id}">
          <div class="learning-thumbnail">
            ${course.videoUrl ? `
              <iframe 
                src="${getYouTubeEmbedUrl(course.videoUrl)}" 
                title="${escapeHtml(course.title)}"
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
              </iframe>` : `
              <div class="thumbnail-placeholder">
                ${svg(ICONS.book)}
              </div>`}
          </div>
          <div class="learning-info">
            <h3>${escapeHtml(course.title)}</h3>
            <p>${escapeHtml(course.description || '')}</p>
            <span class="learning-date">${formatDate(course.createdAt)}</span>
            ${isAdmin ? `
              <div class="learning-actions">
                <button class="btn-small btn-edit" onclick="editCourse('${course.id}')">تعديل</button>
                <button class="btn-small btn-delete" onclick="deleteCourse('${course.id}')">حذف</button>
              </div>` : ''}
          </div>
        </div>
      `).join('')}
    </div>` : `
    <div class="panel">
      ${emptyState('book', t('empty.learning.title'), t('empty.learning.sub'))}
    </div>`;
  
  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.learning')}</h2>
    <p class="dash-sub">${t('tabs.learningSub')}</p>
    ${adminControls}
    ${coursesHTML}
    
    <!-- Add/Edit Course Modal -->
    <div class="course-modal" id="courseModal" hidden>
      <div class="course-modal-overlay" onclick="closeCourseModal()"></div>
      <div class="course-modal-box">
        <div class="course-modal-header">
          <h3 id="courseModalTitle">إضافة دورة تكوينية</h3>
          <button class="modal-close" onclick="closeCourseModal()">×</button>
        </div>
        <form class="course-modal-form" id="courseForm" onsubmit="saveCourse(event)">
          <input type="hidden" name="courseId" id="courseIdInput">
          <label>
            <span>عنوان الدورة</span>
            <input type="text" name="title" id="courseTitleInput" required placeholder="أدخل عنوان الدورة">
          </label>
          <label>
            <span>وصف الدورة</span>
            <textarea name="description" id="courseDescInput" rows="3" placeholder="وصف مختصر للدورة"></textarea>
          </label>
          <label>
            <span>رابط فيديو YouTube</span>
            <input type="url" name="videoUrl" id="courseVideoInput" placeholder="https://www.youtube.com/watch?v=...">
          </label>
          <button type="submit" class="btn-primary">حفظ الدورة</button>
        </form>
      </div>
    </div>`;
}

// Helper function to convert YouTube URL to embed URL
function getYouTubeEmbedUrl(url) {
  if (!url) return '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }
  return url;
}

// Course management functions (Admin only)
window.openAddCourseModal = function() {
  if (state.user?.role !== 'staff') return;
  document.getElementById('courseModal').hidden = false;
  document.getElementById('courseModalTitle').textContent = 'إضافة دورة تكوينية';
  document.getElementById('courseForm').reset();
  document.getElementById('courseIdInput').value = '';
};

window.closeCourseModal = function() {
  document.getElementById('courseModal').hidden = true;
};

window.editCourse = async function(courseId) {
  if (state.user?.role !== 'staff') return;
  const course = await getTrainingVideoById(courseId);
  if (!course) return;
  
  document.getElementById('courseModal').hidden = false;
  document.getElementById('courseModalTitle').textContent = 'تعديل الدورة';
  document.getElementById('courseIdInput').value = courseId;
  document.getElementById('courseTitleInput').value = course.title || '';
  document.getElementById('courseDescInput').value = course.description || '';
  document.getElementById('courseVideoInput').value = course.videoUrl || '';
};

window.saveCourse = async function(e) {
  e.preventDefault();
  if (state.user?.role !== 'staff') return;
  
  const form = e.target;
  const courseId = form.courseId.value;
  const data = {
    title: form.title.value,
    description: form.description.value,
    videoUrl: form.videoUrl.value,
    updatedBy: state.user.uid,
    updatedByName: friendlyName(state.user.name || state.user.email)
  };
  
  if (courseId) {
    await updateTrainingVideo(courseId, data);
    showToast('تم تحديث الدورة بنجاح', 'success');
  } else {
    await addTrainingVideo({
      ...data,
      createdBy: state.user.uid,
      createdByName: friendlyName(state.user.name || state.user.email)
    });
    showToast('تم إضافة الدورة بنجاح', 'success');
  }
  
  closeCourseModal();
  renderLearning(document.getElementById('dashContent'));
};

window.deleteCourse = async function(courseId) {
  if (state.user?.role !== 'staff') return;
  if (!confirm('هل تريد حذف هذه الدورة؟')) return;
  
  await deleteTrainingVideo(courseId);
  showToast('تم حذف الدورة', 'info');
  renderLearning(document.getElementById('dashContent'));
};

// =====================================================================
//  DOCUMENTS TAB  —  للإدارة فقط
// =====================================================================
function renderDocuments(host) {
  if (state.user?.role !== 'staff') {
    host.innerHTML = `
      <h2 class="dash-h1">${t('tabs.documents')}</h2>
      <p class="dash-sub">${t('tabs.documentsSub')}</p>
      <div class="panel">${emptyState('lock', 'هذا القسم للإدارة فقط', 'يمكن للإدارة فقط الوصول إلى قسم الوثائق وإنشائها')}</div>`;
    return;
  }

  const user = state.user;
  const fullName = friendlyName(user.name || user.email || '');
  const position = user.position || '';
  const department = t('service.' + (user.service || ''));
  const createdBy = fullName ? `${fullName} – ${department}` : department;

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.documents')}</h2>
    <p class="dash-sub">${t('tabs.documentsSub')}</p>
    <div class="panel" style="margin-bottom:16px;padding:12px 16px;border-radius:10px;background:var(--surface2,#f1f5f9);">
      <small style="color:var(--muted);">المنشئ: <strong>${escapeHtml(createdBy)}</strong>${position ? ` — ${escapeHtml(position)}` : ''}</small>
    </div>
    <div class="documents-grid">
      <div class="doc-card">
        <div class="doc-icon">📄</div>
        <h3>شهادة عمل</h3>
        <p>وثيقة تثبت انتماء الموظف للمؤسسة</p>
        <button class="btn-primary" onclick="generateDocument('work_certificate')">
          ${t('doc.generate')}
        </button>
      </div>
      <div class="doc-card">
        <div class="doc-icon">💰</div>
        <h3>كشف الراتب</h3>
        <p>كشف الراتب الشهري للموظف</p>
        <button class="btn-primary" onclick="generateDocument('salary_slip')">
          ${t('doc.generate')}
        </button>
      </div>
      <div class="doc-card">
        <div class="doc-icon">🎓</div>
        <h3>شهادة خبرة</h3>
        <p>وثيقة تثبت سنوات الخبرة المهنية</p>
        <button class="btn-primary" onclick="generateDocument('experience_certificate')">
          ${t('doc.generate')}
        </button>
      </div>
    </div>`;
}

window.generateDocument = function(type) {
  const user = state.user;
  if (!user) return;

  const fullName = friendlyName(user.name || user.email || '') || '—';
  const position = user.position || '—';
  const department = t('service.' + (user.service || '')) || '—';
  const today = new Date().toLocaleDateString('ar-DZ', { day: 'numeric', month: 'long', year: 'numeric' });
  const docId = 'DOC-' + Date.now();

  const titles = {
    work_certificate: 'شهادة عمل',
    salary_slip: 'كشف الراتب',
    experience_certificate: 'شهادة خبرة'
  };
  const docTitle = titles[type] || 'وثيقة رسمية';

  const bodyTexts = {
    work_certificate: `نشهد نحن إدارة الجامعة بأن السيد/ة <strong>${fullName}</strong> يشغل منصب <strong>${position}</strong> في <strong>${department}</strong>، وذلك لإثبات الانتماء الوظيفي وتقديمه لمن يلزم.`,
    salary_slip: `نُقرّ بأن السيد/ة <strong>${fullName}</strong> المنتسب/ة إلى <strong>${department}</strong> بصفة <strong>${position}</strong> يتقاضى/تتقاضى راتبه/راتبها الشهري المقرر وفق النظام المعمول به.`,
    experience_certificate: `نشهد بأن السيد/ة <strong>${fullName}</strong> يعمل/تعمل لدى مؤسستنا في منصب <strong>${position}</strong> ضمن <strong>${department}</strong>، وله/لها خبرة مهنية موثقة في هذا المجال.`
  };
  const bodyText = bodyTexts[type] || '';

  const docHTML = `<!DOCTYPE html><html lang="ar" dir="rtl">
<head><meta charset="UTF-8"><title>${docTitle}</title>
<style>
  body{font-family:'Cairo',Arial,sans-serif;margin:0;padding:40px;background:#fff;color:#1a1a2e;direction:rtl;}
  .doc-header{text-align:center;border-bottom:3px solid #1a1a2e;padding-bottom:20px;margin-bottom:30px;}
  .doc-header h1{font-size:28px;margin:0 0 6px;}
  .doc-header p{color:#666;margin:0;font-size:14px;}
  .doc-body{font-size:16px;line-height:2;margin-bottom:30px;}
  .doc-info{background:#f8f9fa;border-radius:8px;padding:16px;margin-bottom:24px;}
  .doc-info p{margin:6px 0;}
  .doc-footer{margin-top:60px;display:flex;justify-content:space-between;align-items:flex-end;}
  .doc-stamp{text-align:center;border:2px dashed #ccc;padding:20px 30px;border-radius:8px;color:#999;font-size:13px;}
  .doc-sign{text-align:center;}
  .doc-sign p{font-size:13px;color:#666;margin:0;}
  .doc-id{text-align:center;margin-top:20px;font-size:11px;color:#aaa;}
</style>
</head>
<body>
  <div class="doc-header">
    <h1>الجمهورية الجزائرية الديمقراطية الشعبية</h1>
    <p>وزارة التعليم العالي والبحث العلمي — الجامعة</p>
    <h2 style="margin:12px 0 0;font-size:22px;">${docTitle}</h2>
  </div>
  <div class="doc-info">
    <p><strong>الاسم الكامل:</strong> ${fullName}</p>
    <p><strong>المنصب:</strong> ${position}</p>
    <p><strong>القسم / المصلحة:</strong> ${department}</p>
    <p><strong>التاريخ:</strong> ${today}</p>
    <p><strong>رقم الوثيقة:</strong> ${docId}</p>
  </div>
  <div class="doc-body">${bodyText}</div>
  <div class="doc-footer">
    <div class="doc-stamp">ختم المؤسسة</div>
    <div class="doc-sign">
      <div style="width:120px;border-top:2px solid #333;padding-top:8px;margin:0 auto;"></div>
      <p>توقيع المسؤول</p>
      <p><strong>${fullName}</strong></p>
    </div>
  </div>
  <div class="doc-id">رقم المرجع: ${docId} — صدر بتاريخ ${today}</div>
</body></html>`;

  const blob = new Blob([docHTML], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${docTitle}_${Date.now()}.html`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('تم إنشاء الوثيقة وتحميلها بنجاح ✓', 'success');
};

// =====================================================================
//  EMPLOYEE CARD TAB
// =====================================================================
async function renderEmployeeCard(host) {
  const user = state.user;
  if (!user || user.role === 'guest') {
    host.innerHTML = `<div class="panel">${emptyState('lock', t('empty.guest.title'), t('empty.guest.sub'))}</div>`;
    return;
  }

  // Show loading
  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.card')}</h2>
    <p class="dash-sub">${t('tabs.cardSub')}</p>
    <div class="panel" style="text-align:center;padding:40px;">
      <div class="spinner" style="margin:0 auto 12px;"></div>
      <p>جاري تحميل بيانات البطاقة...</p>
    </div>`;

  // Fetch fresh data from Firestore
  let profile = {};
  try {
    const result = await getUserProfile(user.uid);
    if (result.success) profile = result.data;
  } catch(e) { profile = {}; }

  const rawName = profile.name || user.name || user.email || '';
  const displayName = friendlyName(rawName) || '—';
  const position = profile.position || user.position || '—';
  const deptKey = profile.service || user.service || '';
  const department = (deptKey ? t('service.' + deptKey) : '') || '—';
  const photoURL = profile.photoURL || user.photoURL || '';
  const employeeId = 'EMP-' + (user.uid || Date.now()).toString().slice(-6).toUpperCase();
  const initial = displayName.charAt(0).toUpperCase();

  // QR data
  const qrData = JSON.stringify({ uid: user.uid, name: displayName, employeeId, department });

  const photoHTML = photoURL
    ? `<img src="${escapeHtml(photoURL)}" alt="${escapeHtml(displayName)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
    : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;color:#fff;">${initial}</div>`;

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.card')}</h2>
    <p class="dash-sub">${t('tabs.cardSub')}</p>

    <style>
      .emp-card-wrap { perspective: 1000px; width: 340px; height: 210px; margin: 0 auto 24px; cursor: pointer; }
      .emp-card-inner { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 0.65s cubic-bezier(.4,0,.2,1); border-radius: 18px; }
      .emp-card-wrap.flipped .emp-card-inner { transform: rotateY(180deg); }
      .emp-card-face { position: absolute; inset: 0; border-radius: 18px; backface-visibility: hidden; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.18); }
      .emp-card-front { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); color: #fff; }
      .emp-card-back { background: linear-gradient(135deg, #0f3460 0%, #16213e 50%, #1a1a2e 100%); color: #fff; transform: rotateY(180deg); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
    </style>

    <div class="emp-card-wrap" id="employeeCardWrap" onclick="flipCard()">
      <div class="emp-card-inner" id="empCardInner">

        <!-- FRONT -->
        <div class="emp-card-face emp-card-front">
          <!-- Header strip -->
          <div style="display:flex;align-items:center;gap:8px;padding:10px 14px 8px;border-bottom:1px solid rgba(255,255,255,0.12);">
            <div style="width:24px;height:24px;opacity:0.9;">${svg(ICONS.book)}</div>
            <div style="line-height:1.2;">
              <div style="font-size:10px;font-weight:800;letter-spacing:0.8px;opacity:0.95;">جامعة الجزائر</div>
              <div style="font-size:8px;opacity:0.6;">Université d'Alger — Smart HR</div>
            </div>
            <div style="margin-right:auto;font-size:9px;opacity:0.5;font-family:monospace;">${employeeId}</div>
          </div>
          <!-- Body -->
          <div style="display:flex;padding:12px 14px;gap:12px;align-items:flex-start;">
            <!-- Photo -->
            <div id="cardPhoto" style="width:72px;height:72px;border-radius:12px;overflow:hidden;border:2px solid rgba(255,255,255,0.3);background:rgba(255,255,255,0.1);flex-shrink:0;">
              ${photoHTML}
            </div>
            <!-- Info -->
            <div style="flex:1;min-width:0;padding-top:4px;">
              <div style="font-size:15px;font-weight:800;margin-bottom:3px;letter-spacing:0.3px;">${escapeHtml(displayName)}</div>
              <div style="font-size:11px;color:rgba(255,255,255,0.75);margin-bottom:2px;">${escapeHtml(position)}</div>
              <div style="font-size:10px;color:rgba(255,255,255,0.5);">${escapeHtml(department)}</div>
              <!-- Gold accent line -->
              <div style="width:32px;height:2px;background:linear-gradient(90deg,#f0a500,#f7c948);border-radius:2px;margin-top:8px;"></div>
            </div>
            <!-- QR Code -->
            <div style="background:#fff;border-radius:8px;padding:4px;flex-shrink:0;">
              <canvas id="qrCodeCanvas" width="60" height="60" style="display:block;"></canvas>
            </div>
          </div>
          <!-- Footer -->
          <div style="position:absolute;bottom:0;left:0;right:0;padding:6px 14px;background:rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:space-between;">
            <div style="font-size:8px;opacity:0.5;letter-spacing:1px;">UNIVERSITY ID CARD</div>
            <div style="display:flex;gap:2px;">${[...Array(8)].map(()=>`<div style="width:2px;height:12px;background:rgba(255,255,255,0.3);border-radius:1px;"></div>`).join('')}</div>
          </div>
        </div>

        <!-- BACK -->
        <div class="emp-card-face emp-card-back">
          <div style="width:48px;height:48px;opacity:0.7;margin-bottom:4px;">${svg(ICONS.book)}</div>
          <div style="font-size:14px;font-weight:800;letter-spacing:0.5px;">جامعة الجزائر</div>
          <div style="font-size:10px;opacity:0.6;">نظام التسيير الذكي للموارد البشرية</div>
          <div style="width:60px;height:1px;background:rgba(255,255,255,0.2);margin:6px 0;"></div>
          <div style="font-size:12px;font-weight:700;">${escapeHtml(displayName)}</div>
          <div style="font-size:10px;opacity:0.6;">${escapeHtml(position)}</div>
          <div style="font-family:monospace;font-size:11px;opacity:0.5;margin-top:8px;letter-spacing:2px;">${employeeId}</div>
        </div>

      </div>
    </div>

    <!-- Controls -->
    <div class="card-actions" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
      <button class="btn-secondary" onclick="flipCard()" style="display:flex;align-items:center;gap:6px;">
        <span>🔄</span> ${t('card.flip')}
      </button>
      <label class="btn-secondary" style="cursor:pointer;display:flex;align-items:center;gap:6px;">
        <span>📷</span> ${t('card.changePhoto')}
        <input type="file" accept="image/*" onchange="changeCardPhoto(event)" hidden>
      </label>
      <button class="btn-primary" onclick="downloadCard()" style="display:flex;align-items:center;gap:6px;">
        <span>⬇️</span> ${t('card.download')}
      </button>
    </div>`;

  // Generate QR code
  requestAnimationFrame(() => {
    const qrCanvas = document.getElementById('qrCodeCanvas');
    if (qrCanvas && typeof QRCode !== 'undefined') {
      QRCode.toCanvas(qrCanvas, qrData, {
        width: 60, margin: 1,
        color: { dark: '#1a1a2e', light: '#ffffff' },
        errorCorrectionLevel: 'M'
      }, (err) => { if (err) console.warn('[Card] QR error:', err); });
    } else if (qrCanvas) {
      // Fallback: draw text QR placeholder
      const ctx = qrCanvas.getContext('2d');
      ctx.fillStyle = '#f0f0f0';
      ctx.fillRect(0, 0, 60, 60);
      ctx.fillStyle = '#333';
      ctx.font = '8px monospace';
      ctx.fillText('QR', 22, 33);
    }
  });
}

// Card functions
window.flipCard = function() {
  const wrap = document.getElementById('employeeCardWrap');
  if (wrap) wrap.classList.toggle('flipped');
};

window.changeCardPhoto = async function(event) {
  const file = event.target.files[0];
  if (!file) return;

  showToast('جاري رفع الصورة بجودة عالية...', 'info');

  // Compress photo using Canvas at high quality (max 1200x1200, quality 0.95)
  async function compressImage(inputFile, maxSize = 1200, quality = 0.95) {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(inputFile);
      img.onload = () => {
        URL.revokeObjectURL(url);
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        if (w > maxSize || h > maxSize) {
          if (w > h) { h = Math.round(h * maxSize / w); w = maxSize; }
          else { w = Math.round(w * maxSize / h); h = maxSize; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(resolve, 'image/jpeg', quality);
      };
      img.onerror = () => resolve(inputFile);
      img.src = url;
    });
  }

  const compressedBlob = await compressImage(file);
  const compressedFile = new File([compressedBlob], 'photo.jpg', { type: 'image/jpeg' });

  // Show preview immediately
  const previewUrl = URL.createObjectURL(compressedBlob);
  const photoEl = document.getElementById('cardPhoto');
  if (photoEl) {
    photoEl.innerHTML = `<img src="${previewUrl}" alt="Photo" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
  }
  const avatarImg = document.getElementById('profileAvatarImg');
  const profileInitial = document.getElementById('profileInitial');
  if (avatarImg) { avatarImg.src = previewUrl; avatarImg.style.display = 'block'; }
  if (profileInitial) profileInitial.style.display = 'none';

  // Upload compressed photo to Firebase Storage
  if (state.user?.uid) {
    const result = await uploadFile(`users/${state.user.uid}/photo.jpg`, compressedFile);
    if (result.success) {
      await updateUserData(state.user.uid, { photoURL: result.url });
      state.user.photoURL = result.url;
      saveState();
      showToast('تم رفع الصورة بجودة عالية ✓', 'success');
    } else {
      showToast('تعذر رفع الصورة إلى Firebase', 'error');
    }
  }
};

window.downloadCard = function() {
  showToast('جاري تحميل البطاقة...', 'info');
};

// =====================================================================
//  ADMIN PANEL
// =====================================================================
async function renderAdmin(host) {
  const tabs = ['requests', 'chats', 'services', 'archive'];
  
  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.admin')}</h2>
    <p class="dash-sub">${t('tabs.adminSub')}</p>
    <div class="tabs" id="adminTabs">
      ${tabs.map(tab => `
        <button class="tab ${state.adminTab === tab ? 'active' : ''}" data-atab="${tab}">
          ${tab === 'archive' ? svg(ICONS.archive) + ' ' : ''}${t('admin.' + tab)}
        </button>`).join('')}
    </div>
    <div id="adminBody"></div>`;

  host.querySelectorAll('#adminTabs .tab').forEach(b => {
    b.addEventListener('click', () => {
      state.adminTab = b.dataset.atab;
      saveState();
      renderAdmin(host);
    });
  });

  const body = host.querySelector('#adminBody');
  switch (state.adminTab) {
    case 'requests': await renderAdminRequests(body); break;
    case 'chats': renderAdminChats(body); break;
    case 'services': renderAdminServices(body); break;
    case 'archive': await renderAdminArchive(body); break;
  }
}

async function renderAdminRequests(body) {
  const reqs = await getAllRequests(state.adminFilter !== 'all' ? state.adminFilter : null);
  const pending = reqs.filter(r => r.status === 'pending');
  const processed = reqs.filter(r => r.status !== 'pending');

  const card = (r, actions) => `
    <div class="admin-req-card">
      <div class="admin-req-header">
        <span class="admin-req-icon">${r.icon}</span>
        <div class="admin-req-info">
          <strong>${escapeHtml(r.title)}</strong>
          <span class="admin-req-meta">
            ${t('admin.from')}: <em>${escapeHtml(r.userName || '-')}</em>
            ${r.userService ? ` - ${t('service.' + r.userService)}` : ''}
            - ${formatDate(r.createdAt)}
            ${r.urgency === 'urgent' ? `<span class="urgency-badge">${t('admin.urgency.urgent')}</span>` : ''}
          </span>
        </div>
        <span class="request-badge badge-${r.status}">${getStatusLabel(r.status)}</span>
      </div>
      ${r.details ? `<div class="admin-req-details"><span>${t('admin.details')}:</span> ${escapeHtml(r.details)}</div>` : ''}
      <div class="admin-req-actions">
        ${actions ? `
          <button class="btn-approve" data-act="approve" data-id="${r.id}">${t('admin.approve')} \u2713</button>
          <button class="btn-reject" data-act="reject" data-id="${r.id}">${t('admin.reject')} \u2717</button>` : ''}
        <button class="btn-del-req" data-act="delete" data-id="${r.id}" title="${t('admin.delete')}">${svg(ICONS.trash)}</button>
      </div>
    </div>`;

  body.innerHTML = `
    ${filterPillsHTML()}
    ${pending.length + processed.length === 0
      ? `<div class="panel">${emptyState('inbox', t('empty.admin.requests.title'), t('empty.admin.requests.sub'))}</div>`
      : `
        ${pending.length > 0 ? `
          <div class="admin-section-label"><span class="dot-pending"></span>${t('status.pending')} (${pending.length})</div>
          <div class="admin-req-list">${pending.map(r => card(r, true)).join('')}</div>` : ''}
        ${processed.length > 0 ? `
          <div class="admin-section-label" style="margin-top:18px;"><span class="dot-processed"></span>${t('admin.processed')} (${processed.length})</div>
          <div class="admin-req-list">${processed.map(r => card(r, false)).join('')}</div>` : ''}
      `}`;

  bindFilterPills(body, () => renderAdminRequests(body));

  body.querySelectorAll('[data-act]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id;
      const act = btn.dataset.act;
      
      if (act === 'approve') {
        await updateRequestStatus(id, 'approved');
        showToast('\u2713 ' + t('admin.approve'), 'success');
      }
      if (act === 'reject') {
        await updateRequestStatus(id, 'rejected');
        showToast('\u2717 ' + t('admin.reject'), 'warning');
      }
      if (act === 'delete') {
        if (!confirm(t('svc.deleteConfirm'))) return;
        await archiveRequest(id);
        showToast(t('admin.delete') + ' \u2713', 'info');
      }
      renderAdminRequests(body);
    });
  });
}

function filterPillsHTML() {
  return `<div class="service-pills" id="filterPills">
    ${[['all', t('admin.allServices')], ['professors', t('service.professors')], ['admin', t('service.admin')], ['contractors', t('service.contractors')]].map(([k, l]) =>
      `<button class="service-pill ${state.adminFilter === k ? 'active' : ''}" data-fpill="${k}">${l}</button>`).join('')}
  </div>`;
}

function bindFilterPills(container, onFilter) {
  container.querySelectorAll('[data-fpill]').forEach(b => {
    b.addEventListener('click', () => {
      state.adminFilter = b.dataset.fpill;
      saveState();
      onFilter();
    });
  });
}

function renderAdminChats(body) {
  body.innerHTML = `
    ${filterPillsHTML()}
    <div class="panel">${emptyState('msg', t('empty.admin.messages.title'), t('empty.admin.messages.sub'))}</div>`;
  bindFilterPills(body, () => renderAdminChats(body));
}

function renderAdminServices(body) {
  body.innerHTML = `
    <div class="service-grid" style="margin-top:8px;">
      ${['professors', 'admin', 'contractors'].map(s => `
        <div class="service-card tone-${LAWS[s].tone}">
          <div class="service-icon">${svg(ICONS.book)}</div>
          <h3>${LAWS[s].title[state.language]}</h3>
        </div>`).join('')}
    </div>`;
}

async function renderAdminArchive(body) {
  const archive = await getArchive(state.adminFilter !== 'all' ? state.adminFilter : null);
  
  body.innerHTML = `
    ${filterPillsHTML()}
    ${archive.length === 0
      ? `<div class="panel">${emptyState('archive', t('empty.admin.archive.title'), t('empty.admin.archive.sub'))}</div>`
      : `<div class="admin-req-list">
          ${archive.map(r => `
            <div class="admin-req-card archive-card">
              <div class="admin-req-header">
                <span class="admin-req-icon">${r.icon}</span>
                <div class="admin-req-info">
                  <strong>${escapeHtml(r.title)}</strong>
                  <span class="admin-req-meta">
                    ${t('admin.from')}: <em>${escapeHtml(r.userName || '-')}</em>
                    - ${formatDate(r.archivedAt)}
                  </span>
                </div>
                <span class="request-badge badge-${r.status}">${getStatusLabel(r.status)}</span>
              </div>
            </div>`).join('')}
        </div>`}`;
  
  bindFilterPills(body, () => renderAdminArchive(body));
}

// =====================================================================
//  ATTENDANCE TAB
// =====================================================================
async function renderAttendance(host) {
  const records = await getAllAttendance();
  
  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.attendance')}</h2>
    <p class="dash-sub">${t('tabs.attendanceSub')}</p>
    
    <div class="attendance-actions">
      <button class="btn-primary btn-large" onclick="openQRScanner()">
        ${svg(ICONS.qr)} ${t('attendance.scanner')}
      </button>
    </div>
    
    <div class="panel" style="margin-top: 20px;">
      <h3>${t('attendance.history')}</h3>
      <table class="attendance-table">
        <thead>
          <tr>
            <th>${t('attendance.date')}</th>
            <th>${t('attendance.in')}</th>
            <th>${t('attendance.out')}</th>
            <th>${t('attendance.duration')}</th>
            <th>${t('attendance.late')}</th>
          </tr>
        </thead>
        <tbody>
          ${records.length > 0 ? records.map(r => `
            <tr>
              <td>${r.date}</td>
              <td>${r.checkIn || '-'}</td>
              <td>${r.checkOut || '-'}</td>
              <td>${r.workDuration ? r.workDuration + ' دقيقة' : '-'}</td>
              <td>${r.lateMinutes ? r.lateMinutes + ' دقيقة' : '-'}</td>
            </tr>`).join('') : `
            <tr>
              <td colspan="5" style="text-align: center; padding: 40px;">لا توجد سجلات حضور</td>
            </tr>`}
        </tbody>
      </table>
    </div>`;
}

window.openQRScanner = function() {
  const modal = document.getElementById('qrScannerModal');
  const video = document.getElementById('qrVideo');
  const canvas = document.getElementById('qrCanvas');
  const statusEl = document.getElementById('qrScanStatus');
  const closeBtn = document.getElementById('qrScannerClose');
  if (!modal) { showToast('عنصر الماسح غير موجود', 'error'); return; }

  modal.style.display = 'flex';
  let stream = null;
  let scanLoop = null;
  let lastScan = 0;

  function stopScanner() {
    if (scanLoop) { cancelAnimationFrame(scanLoop); scanLoop = null; }
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    modal.style.display = 'none';
  }

  closeBtn.onclick = stopScanner;

  async function startCamera() {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      video.srcObject = stream;
      await video.play();
      statusEl.textContent = 'وجّه الكاميرا نحو رمز QR...';
      scanFrame();
    } catch(err) {
      statusEl.textContent = 'تعذر الوصول إلى الكاميرا: ' + err.message;
    }
  }

  function scanFrame() {
    if (!video.videoWidth) { scanLoop = requestAnimationFrame(scanFrame); return; }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = typeof jsQR !== 'undefined' ? jsQR(imageData.data, imageData.width, imageData.height, { inversionAttempts: 'dontInvert' }) : null;
    if (code && Date.now() - lastScan > 3000) {
      lastScan = Date.now();
      handleQRResult(code.data);
    } else {
      scanLoop = requestAnimationFrame(scanFrame);
    }
  }

  async function handleQRResult(data) {
    statusEl.textContent = 'تم المسح! جاري تسجيل الحضور...';
    let uid = state.user?.uid;
    let parsedName = friendlyName(state.user?.name || state.user?.email || '');
    try {
      const parsed = JSON.parse(data);
      if (parsed.uid) uid = parsed.uid;
      if (parsed.name) parsedName = parsed.name;
    } catch { uid = uid || data; }

    if (!uid) {
      statusEl.textContent = 'بيانات QR غير صالحة';
      setTimeout(() => { scanLoop = requestAnimationFrame(scanFrame); }, 2000);
      return;
    }

    const result = await recordQRAttendance(uid, data);
    if (result.success) {
      let msg = '';
      if (result.type === 'in') {
        msg = `✓ تم تسجيل الدخول: ${parsedName} — الساعة ${result.time}`;
        if (result.lateMinutes > 0) msg += ` (تأخر ${result.lateMinutes} دقيقة)`;
      } else {
        const hours = result.workDuration ? Math.floor(result.workDuration / 60) : 0;
        const mins = result.workDuration ? result.workDuration % 60 : 0;
        msg = `✓ تم تسجيل الانصراف: ${parsedName} — ${hours}س ${mins}د عمل`;
      }
      statusEl.textContent = msg;
      showToast(msg, 'success');
      setTimeout(() => {
        stopScanner();
        renderAttendance(document.getElementById('dashContent'));
      }, 2500);
    } else if (result.error === 'already_complete') {
      statusEl.textContent = `سجل اليوم مكتمل: دخول ${result.checkIn} — خروج ${result.checkOut}`;
      setTimeout(() => { stopScanner(); }, 3000);
    } else {
      statusEl.textContent = 'حدث خطأ أثناء تسجيل الحضور: ' + (result.error || '');
      setTimeout(() => { scanLoop = requestAnimationFrame(scanFrame); }, 2000);
    }
  }

  startCamera();
};

// =====================================================================
//  UTILITY FUNCTIONS
// =====================================================================
function formatDate(timestamp) {
  if (!timestamp) return '-';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const locale = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-US' }[state.language] || 'ar-DZ';
  return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  
  setTimeout(() => toast.remove(), 3000);
}

// =====================================================================
//  INITIALIZATION
// =====================================================================
function init() {
  console.log('[App] Initializing...');
  
  applyTheme(state.theme);
  applyLanguage(state.language);
  updateLiveTime();

  // Theme toggle
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    saveState();
  });

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => {
      applyLanguage(b.dataset.lang);
      saveState();
    });
  });

  // Navigation buttons
  document.querySelectorAll('[data-go]').forEach(b => {
    b.addEventListener('click', () => showPage(b.dataset.go));
  });

  // Guest login
  document.querySelectorAll('[data-act="guest"]').forEach(b => {
    b.addEventListener('click', doGuestLogin);
  });

  // Service selection
  document.querySelectorAll('[data-service]').forEach(b => {
    b.addEventListener('click', () => {
      state.selectedService = b.dataset.service;
      saveState();
      showPage('login');
    });
  });

  // Login form
  document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await doLogin('user', state.selectedService, fd.get('email'), fd.get('password'), false);
  });

  // Staff login form
  document.getElementById('staffLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await doLogin('staff', null, fd.get('email'), fd.get('password'), true);
  });

  // Sidebar navigation
  document.querySelectorAll('.side-link').forEach(b => {
    b.addEventListener('click', () => {
      state.activeTab = b.dataset.tab;
      saveState();
      renderDashboard();
    });
  });

  // Logout
  document.getElementById('logoutBtn')?.addEventListener('click', doLogout);

  // Listen to auth state changes
  onAuthChange(async (user) => {
    console.log('[App] Auth state changed:', user ? user.email : 'logged out');
    if (user && !state.user) {
      const userData = await getUserData(user.uid);
      if (userData) {
        state.user = { uid: user.uid, email: user.email, ...userData };
        saveState();
        showPage('dashboard');
      }
    }
  });

  // Check if user is already logged in
  if (state.user) {
    console.log('[App] User already logged in:', state.user.email);
    showPage('dashboard');
  } else {
    showPage('home');
  }
  
  console.log('[App] Initialization complete');
}

// Start the app
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
