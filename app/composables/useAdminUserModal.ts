import { reactive, ref, watch, onBeforeUnmount } from 'vue';

export function useAdminUserModal(props: any, emit: any) {
  const form = reactive({
    email: '',
    password: '',
    confirmPassword: '',
    usertype: 'Staff' as 'Admin' | 'Staff' | 'Customer',
    username: '',
    age: null as number | null,
    fname: '',
    mname: '',
    lname: '',
    is_active: true
  });

  const errors = ref<Record<string, string>>({});

  const validateForm = () => {
    errors.value = {};
    if (!form.email) errors.value.email = 'Email is required';
    if (!form.username) errors.value.username = 'Username is required';
    if (form.age === null || form.age < 1) errors.value.age = 'Valid age is required';
    if (!form.fname) errors.value.fname = 'First name is required';
    if (!form.lname) errors.value.lname = 'Last name is required';
    if (!form.email.includes('@')) errors.value.email = 'Valid email is required';
    if (!form.password && !errors.value.password) errors.value.password = 'Password is required';
    if (form.password && form.password !== form.confirmPassword) errors.value.confirmPassword = 'Passwords do not match';
    return Object.keys(errors.value).length === 0;
  };

  const handleSubmit = () => {
    if (props.isEditing) {
      emit('submit', { usertype: form.usertype });
      return;
    }
    if (!validateForm()) return;
    const submitData: any = {
      email: form.email,
      usertype: form.usertype,
      username: form.username,
      age: form.age,
      fname: form.fname,
      mname: form.mname,
      lname: form.lname,
      is_active: form.is_active
    };
    if (form.password) submitData.password = form.password;
    emit('submit', submitData);
  };

  const resetForm = () => {
    Object.assign(form, {
      email: '', password: '', confirmPassword: '',
      usertype: 'Staff', username: '', age: null,
      fname: '', mname: '', lname: '', is_active: true
    });
    errors.value = {};
  };

  const populateForm = (data: Record<string, any> | null) => {
    if (!data) { resetForm(); return; }
    Object.assign(form, {
      email: data.email || '', password: '', confirmPassword: '',
      usertype: data.usertype || 'Staff', username: data.username || '',
      age: data.age ?? null, fname: data.fname || '',
      mname: data.mname || '', lname: data.lname || '',
      is_active: data.is_active !== undefined ? data.is_active : true
    });
  };

  const handleClose = () => { resetForm(); emit('close'); };

  watch(() => props.isOpen, (open) => {
    if (import.meta.client) document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) populateForm(props.userData || null);
  });

  watch(() => props.userData, (userData) => {
    if (props.isOpen) populateForm(userData || null);
  });

  onBeforeUnmount(() => {
    if (import.meta.client) document.documentElement.style.overflow = '';
  });

  const getFieldError = (field: string) => errors.value[field];
  const hasError = (field: string) => !!errors.value[field];

  return {
    form,
    errors,
    handleSubmit,
    handleClose,
    getFieldError,
    hasError
  };
}
