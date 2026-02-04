<script setup lang="ts">
// librarys
import { ref, reactive, computed } from 'vue';
// store
import { useAccountStore } from '../stores/account';
// types
import type { Account } from '../types/account';
import type { FormInstance } from 'element-plus'
// components
import Tags from './Tags.vue';
// const
import { ACCOUNT_TYPES } from '../const/accountTypes';

type inputTypes = 'login' | 'password' 

const accountTypes = [ ACCOUNT_TYPES.LDAP, ACCOUNT_TYPES.LOCAL ];

const props = defineProps<{
  account: Account,
  isPasword: Boolean,
}>()

const store = useAccountStore();

const formRef = ref<FormInstance>();
const errors = reactive<Record<string, string>>({});

const validateLogin = (_: any, value: string, callback: Function) => {
  if (!value || value.length < 4) {
    callback(new Error('Логин должен быть минимум 4 символа'))
  } else {
    callback()
  }
}

const validatePassword = (_: any, value: string, callback: Function) => {
  if (!value) {
    callback(new Error('Введите пароль'))
    return
  }

  const hasUppercase = /[A-ZА-ЯЁ]/.test(value)
  const hasNumber = /[0-9]/.test(value)
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value)

  if (!hasUppercase || !hasNumber || !hasSpecial) {
    callback(
      new Error(
        'Пароль должен содержать заглавную букву, число и спецсимвол'
      )
    )
  } else {
    callback()
  }
}

const rules = {
    login: [
        { required: true, trigger: 'blur' },
        { validator: validateLogin, trigger: 'blur' }
    ],
    password: [
        { required: props.isPasword, trigger: 'blur' },
        { validator: validatePassword, trigger: 'blur' }
    ]
}

const isFormValid = computed(() => !errors.login && !errors.password);

function onValidate(prop: string, isValid: boolean, message: string) {  
    if (!isValid) {
        errors[prop] = message
    } else {
        delete errors[prop]
    }
}

async function onSelectChange(account: Account) {
    if (account.type !== ACCOUNT_TYPES.LDAP.value) {
        store.updateAccount(Object.assign(props.account, { isValid: false }));
        setTimeout(() => onInputChange('password'));
        return;
    }
    store.updateAccount(account);
    store.saveToStorage();
}

async function onInputChange(type: inputTypes) {
    try {
        await formRef.value?.validateField(type);
    } catch (e) {
        store.updateAccount(Object.assign(props.account, { isValid: false }));
        return;
    }

    if (!isFormValid.value) {
        store.updateAccount(Object.assign(props.account, { isValid: false }));
        return;
    }
    

    if (props.isPasword) {
        if (props.account.login && props.account.password) {
            store.updateAccount(Object.assign(props.account, { isValid: true }));
            store.saveToStorage();
        }
    } else {
        if (props.account.login) {
            store.updateAccount(Object.assign(props.account, { isValid: true }));
            store.saveToStorage();
        }
    }
}
</script>

<template>
    <el-form
        ref="formRef"
        class="AccountRowForm"
        :span="24"
        :model="account"
        :rules="rules"
        inline
        status-icon
        @validate="onValidate"
    >
        <el-col :span="5">
            <el-form-item>
                <Tags :account="account"/>
                <span>{{ account.id }}</span>
            </el-form-item>
        </el-col>

        <el-col
            :span="5"
            class="col-select"
        >
            <el-form-item class="select">
                <el-select
                    v-model="account.type"
                    placeholder="Тип"
                    @change="onSelectChange(account)"
                >
                    <el-option
                        v-for="type in accountTypes"
                        :key="type.value"
                        :label="type.label"
                        :value="type.value"
                    />
                </el-select>
            </el-form-item>
        </el-col>

        <el-col :span="5">
            <el-form-item prop="login">
                <el-input
                    v-model="account.login"
                    placeholder="Логин"
                    @blur="onInputChange('login')"
                />
            </el-form-item>
        </el-col>

        <el-col :span="5">
            <el-form-item
                v-if="isPasword"
                prop="password"
            >
                <el-input
                    v-model="account.password"
                    type="password"
                    show-password
                    placeholder="Пароль"
                    @blur="onInputChange('password')"
                />
            </el-form-item>
        </el-col>

        <el-button
            type="danger"
            text
            @click="store.removeAccount(account.id)"
        >
            ✕
        </el-button>
    </el-form>
</template>

<style scoped>
.AccountRowForm {
    display: flex;
}
.col-select {
    padding-right: 2rem;
}
.select {
    width: 100%;
}
</style>