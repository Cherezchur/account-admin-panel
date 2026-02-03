// library
import { ref } from 'vue';
import { defineStore } from 'pinia';
import { nanoid } from 'nanoid';
// types
import type { Account } from '../types/account.ts';
// const
import { ACCOUNT_TYPES } from '../const/accountTypes.ts';

export const useAccountStore = defineStore('account', () => {
    const account = ref([] as Account[]);

    function addEmptyAccount() {
        account.value.push({
            id: nanoid(),
            tags: [],
            type: ACCOUNT_TYPES.LDAP,
            login: '',
            password: '',
            isNew: true,
        })
    }


    function setAccounts(accounts: Account[]) {
        account.value = accounts;
    }

    function addAccount(newAccount: Account) {
        account.value.push(newAccount);
    }

    return { account, addEmptyAccount, setAccounts, addAccount };
});