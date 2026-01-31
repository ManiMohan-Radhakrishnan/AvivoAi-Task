import { useToast } from '@chakra-ui/react';

const useToastNotification = () => {
    const toast = useToast();

    const showSuccess = (title, description = '') => {
        toast({
            title,
            description,
            status: 'success',
            duration: 2000,
            isClosable: true,
            position: 'top-right',
        });
    };

    const showError = (title, description = '') => {
        toast({
            title,
            description,
            status: 'error',
            duration: 5000,
            isClosable: true,
            position: 'top-right',
        });
    };

    const showInfo = (title, description = '') => {
        toast({
            title,
            description,
            status: 'info',
            duration: 2000,
            isClosable: true,
            position: 'top-right',
        });
    };

    const showWarning = (title, description = '') => {
        toast({
            title,
            description,
            status: 'warning',
            duration: 3000,
            isClosable: true,
            position: 'top-right',
        });
    };

    return {
        showSuccess,
        showError,
        showInfo,
        showWarning,
    };
};

export default useToastNotification;
