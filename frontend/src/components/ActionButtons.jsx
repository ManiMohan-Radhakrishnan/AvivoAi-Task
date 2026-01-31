import React from 'react';
import { HStack, Button } from '@chakra-ui/react';

const ActionButtons = ({ onAddUser, onRefresh, isLoading }) => {
    return (
        <HStack spacing={4} w={{ base: "full", md: "auto" }}>
            <Button onClick={onAddUser} isDisabled={isLoading} flex={1}>
                Add User
            </Button>

            <Button
                variant="outline"
                onClick={onRefresh}
                isLoading={isLoading}
                flex={1}
            >
                Refresh
            </Button>
        </HStack>
    );
};

export default ActionButtons;
