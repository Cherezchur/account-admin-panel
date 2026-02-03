import { ACCOUNT_TYPES } from '../const/accountTypes';

export type AccountType = typeof ACCOUNT_TYPES.LDAP | typeof ACCOUNT_TYPES.LOCAL;

export interface Account {
    id: string;
    tags: string[];
    type: AccountType;
    login: string;
    password?: string;
    isNew?: boolean;
}