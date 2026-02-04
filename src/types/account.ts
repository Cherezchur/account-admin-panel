import { ACCOUNT_TYPES } from '../const/accountTypes';

export type AccountType = typeof ACCOUNT_TYPES.LDAP.label | typeof ACCOUNT_TYPES.LOCAL.label;
export type Tag = { text: string }

export interface Account {
    id: string;
    tags: Tag[];
    type: AccountType;
    login: string;
    password?: string | null;
    isValid: Boolean;
}