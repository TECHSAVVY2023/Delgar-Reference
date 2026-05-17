export function useAdminCreateImages(emit: any) {
  const onFileChange = (event: Event) => {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    const file = input.files[0];
    if (file) {
      emit("upload-file", file);
    }
  };

  return { onFileChange };
}
