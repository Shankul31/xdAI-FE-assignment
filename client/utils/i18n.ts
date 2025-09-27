import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          personalInfo: {
            sectionTitle: "Personal Info",
            basicInfo: "Basic Information",
            fullName: "Full Name",
            nationalId: "National ID",
            dob: "Date of Birth",
            gender: "Gender",
            genderRequired: "Gender is required",
            additionalDetails: "Additional Details",
            phone: "Phone",
            email: "Email",
            address: "Address",
          },
          location: {
            country: "Country",
            state: "State",
            city: "City",
            countryRequired: "Country is required",
            stateRequired: "State is required",
            cityRequired: "City is required",
          },
          familyFinancial: {
            sectionTitle: "Family & Financial Information",
            maritalStatus: "Marital Status",
            maritalStatusRequired: "Marital status is required",
            dependents: "Dependents",
            dependentsRequired: "Dependents are required",
            employmentStatus: "Employment Status",
            employmentStatusRequired: "Employment status is required",
            monthlyIncome: "Monthly Income",
            monthlyIncomeRequired: "Monthly income is required",
            housingStatus: "Housing Status",
            housingStatusRequired: "Housing status is required",
          },
          situation: {
            sectionTitle: "Situation Descriptions",
            current: "Current Financial Situation",
            employment: "Employment Circumstances",
            reason: "Reason for Applying",
            currentRequired: "Current situation is required",
            employmentRequired: "Employment circumstances are required",
            reasonRequired: "Reason is required",
            helpMeWrite: "Help Me Write",
            helpMeWritePrompt:
              "Help me write a short, clear description for: {{label}}",
            suggestion: "AI Suggestion",
            discard: "Discard",
            accept: "Accept",
            loading: "Loading...",
          },
          stepper: {
            step1: "Personal Info",
            step2: "Family & Financial Info",
            step3: "Situation Descriptions",
            step4: "Review & Submit",
          },
          buttons: {
            next: "Next",
            back: "Back",
            submit: "Submit",
          },
        },
      },
      ar: {
        translation: {
          personalInfo: {
            sectionTitle: "المعلومات الشخصية",
            basicInfo: "المعلومات الأساسية",
            fullName: "الاسم الكامل",
            nationalId: "الرقم الوطني",
            dob: "تاريخ الميلاد",
            gender: "الجنس",
            genderRequired: "الجنس مطلوب",
            additionalDetails: "تفاصيل إضافية",
            phone: "رقم الهاتف",
            email: "البريد الإلكتروني",
            address: "العنوان",
          },
          location: {
            country: "البلد",
            state: "الولاية",
            city: "المدينة",
            countryRequired: "الدولة مطلوبة",
            stateRequired: "الولاية مطلوبة",
            cityRequired: "المدينة مطلوبة",
          },
          familyFinancial: {
            sectionTitle: "المعلومات العائلية والمالية",
            maritalStatus: "الحالة الاجتماعية",
            maritalStatusRequired: "الحالة الاجتماعية مطلوبة",
            dependents: "المعالون",
            dependentsRequired: "عدد المعالين مطلوب",
            employmentStatus: "الوضع الوظيفي",
            employmentStatusRequired: "الوضع الوظيفي مطلوب",
            monthlyIncome: "الدخل الشهري",
            monthlyIncomeRequired: "الدخل الشهري مطلوب",
            housingStatus: "الوضع السكني",
            housingStatusRequired: "الوضع السكني مطلوب",
          },
          situation: {
            sectionTitle: "وصف الحالة",
            current: "الوضع المالي الحالي",
            employment: "الظروف الوظيفية",
            reason: "سبب التقديم",
            currentRequired: "الوضع المالي الحالي مطلوب",
            employmentRequired: "الظروف الوظيفية مطلوبة",
            reasonRequired: "سبب التقديم مطلوب",
            helpMeWrite: "ساعدني في الكتابة",
            helpMeWritePrompt: "ساعدني في كتابة وصف قصير وواضح لـ: {{label}}",
            suggestion: "اقتراح الذكاء الاصطناعي",
            discard: "تجاهل",
            accept: "قبول",
            loading: "جارٍ التحميل...",
          },
          stepper: {
            step1: "المعلومات الشخصية",
            step2: "المعلومات العائلية والمالية",
            step3: "وصف الحالة",
            step4: "مراجعة وتقديم",
          },
          buttons: {
            next: "التالي",
            back: "رجوع",
            submit: "إرسال",
          },
        },
      },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n;
