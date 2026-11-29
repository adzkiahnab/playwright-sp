export const USERS = {
    STANDARD_USER: {
        username: 'standard_user',
        password: 'secret_sauce',
    },
    LOCKED_OUT_USER: {
        username: 'locked_out_user',
        password: 'secret_sauce',
    },
    PROBLEM_USER: {
        username: 'problem_user',
        password: 'secret_sauce',
    },
    PERFORMANCE_GLITCH_USER: {
        username: 'performance_glitch_user',
        password: 'secret_sauce',
    },
    ERROR_USER: {
        username: 'error_user',
        password: 'XXXX',
    },
    EMPTY_CREDENTIALS: {
        username: '',
        password: '',
        expectedError: 'Epic sadface: Username is required',
    },
} as const;

export const NAVIGATION = {
    login: '/',
    inventory: '/inventory.html',
} as const;
