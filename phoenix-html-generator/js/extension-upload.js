(() => {
    'use strict';

    const channel = 'phoenix-hnr-generator-v1';
    const maxSize = 5 * 1024 * 1024;
    const allowedExtensions = /\.(jpe?g|png|gif|webp|bmp)$/i;

    window.phoenixAdminUpload = async file => {
        if (!allowedExtensions.test(file.name)) {
            throw new Error('JPG, JPEG, PNG, GIF, WEBP, BMP 이미지만 업로드할 수 있습니다.');
        }
        if (!file.size) throw new Error('빈 파일은 업로드할 수 없습니다.');
        if (file.size > maxSize) throw new Error('이미지는 5MB 이하만 업로드할 수 있습니다.');

        const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error('이미지 파일을 읽을 수 없습니다.'));
            reader.readAsDataURL(file);
        });
        const id = crypto.randomUUID();

        return new Promise((resolve, reject) => {
            const cleanup = () => {
                clearTimeout(timeout);
                window.removeEventListener('message', receive);
            };
            const receive = event => {
                if (event.source !== window || event.origin !== location.origin ||
                    event.data?.channel !== channel || event.data.type !== 'upload-response' ||
                    event.data.id !== id) return;
                cleanup();
                const { result } = event.data;
                if (result?.url) resolve({ url: result.url });
                else reject(new Error(result?.error || '확장 프로그램에서 업로드 결과를 받지 못했습니다.'));
            };
            const timeout = setTimeout(() => {
                cleanup();
                reject(new Error('확장 프로그램 응답이 없습니다. Phoenix HTML Generator 확장 프로그램이 설치되어 있고 이 페이지에서 실행 중인지 확인해 주세요.'));
            }, 50000);

            window.addEventListener('message', receive);
            window.postMessage({
                channel, type: 'upload-request', id,
                file: { name: file.name, encoded: dataUrl.split(',')[1] }
            }, location.origin);
        });
    };
})();
