import { ref, reactive } from 'vue';

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function useClientContactSection(props: any, emit: any) {
  const formData = reactive<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: props.subjects?.[0] || '',
    message: '',
  });

  const formErrors = ref<FormErrors>({});
  const isSubmitting = ref(false);
  const isSubmitSuccess = ref(false);

  const fieldClass = (hasError: boolean) =>
    `w-full bg-transparent px-0 py-3 text-gray-800 placeholder-gray-300 outline-none text-sm transition-colors ${
      hasError ? 'placeholder-red-300' : ''
    }`;

  const validateForm = (): boolean => {
    formErrors.value = {};
    const errors: FormErrors = {};
    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid email is required';
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) errors.phone = 'Valid phone is required';
    if (!formData.message.trim()) errors.message = 'Message is required';
    formErrors.value = errors;
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    isSubmitting.value = true;
    isSubmitSuccess.value = false;
    try {
      emit('send', { ...formData });
      formData.firstName = '';
      formData.lastName = '';
      formData.email = '';
      formData.phone = '';
      formData.subject = props.subjects?.[0] || '';
      formData.message = '';
      isSubmitSuccess.value = true;
      setTimeout(() => { isSubmitSuccess.value = false; }, 4000);
    } catch (e) {
      console.error(e);
    } finally {
      isSubmitting.value = false;
    }
  };

  return {
    formData,
    formErrors,
    isSubmitting,
    isSubmitSuccess,
    fieldClass,
    handleSubmit
  };
}
