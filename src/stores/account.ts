// library
import { ref } from 'vue';
import { defineStore } from 'pinia';
import { nanoid } from 'nanoid';
// types
import type { Account } from '../types/account.ts';
// const
import { ACCOUNT_TYPES } from '../const/accountTypes.ts';
import { STORAGE_KEY } from '../const/storageKey.ts'

export const useAccountStore = defineStore('account', () => {
    const initialAccounts = ref([] as Account[]);
    const accounts = ref([] as Account[]);
    const isInitialized = ref(false);

    const addEmptyAccount = () => {
        accounts.value.push({
            id: nanoid(),
            tags: [],
            type: ACCOUNT_TYPES.LOCAL.value,
            login: '',
            password: '',
            isValid: false,
        })
    }

    const updateAccount = async (data: Partial<Account>) => {
        const account = accounts.value.find(item => item.id === data.id);
        
        if (account) {
            if (data.type === ACCOUNT_TYPES.LDAP.value) {
                data.password = null;
            } else if (data.password === null) {
                data.password = '';
            }

            Object.assign(account, data);
        }        
    }

    const removeAccount = async (id:string) => {
        const accountId = accounts.value.findIndex(item => item.id === id);
        accounts.value.splice(accountId, 1);
        saveToStorage();
    }

    function loadFromStorage() {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (raw) {
            accounts.value = JSON.parse(raw);
            initialAccounts.value = JSON.parse(raw);
        }
    }

    function saveToStorage() {
        const oldMap = new Map(initialAccounts.value.map(item => [item.id, item]));

        console.log('saveToStorage oldMap:', oldMap);

        const result = accounts.value.map(item => {
            if (item.isValid) {
                console.log('isValid');
                
                return item;
            } else if (!item.isValid && oldMap.has(item.id)) {
                console.log('isInValid');
                return oldMap.get(item.id)!
            }
        }).filter(item => item !== undefined);

        console.log('saveToStorage result: ', result);
        
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    }

    function init() {
        if (!isInitialized.value) {
            loadFromStorage();
            isInitialized.value = true;
        }
    }

    return {
        accounts,
        addEmptyAccount, 
        updateAccount,
        removeAccount,
        saveToStorage,
        init,
    };
});