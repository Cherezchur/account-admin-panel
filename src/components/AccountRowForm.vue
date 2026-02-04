<script setup lang="ts">
// librarys
import { ref, reactive, computed } from 'vue';
// types
import type { Account, Tag } from '../types/account';
import type { FormInstance } from 'element-plus';
// composables
import { validateLogin, validatePassword } from '../composables/validates';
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

const emit = defineEmits(['update', 'saveStore', 'removeAccount'])

const currentAccount = reactive(props.account);
const formRef = ref<FormInstance>();
const errors = reactive<Record<string, string>>({});

const isPassword = computed(() => currentAccount.password !== null)

const rules = {
    login: [
        { required: true, trigger: 'blur' },
        { validator: validateLogin, trigger: 'blur' }
    ],
    password: [
        { required: isPassword, trigger: 'blur' },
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

function changeTags(tags:Tag[]) {
    emit('update', Object.assign(props.account, { tags: tags }));
    emit('saveStore');
}

function onSelectChange(account: Account) {
    if (account.type !== ACCOUNT_TYPES.LDAP.value) {
        emit('update', Object.assign(currentAccount, { isValid: false }));
        setTimeout(() => onInputChange('password'));
        return;
    }
    emit('update', Object.assign(currentAccount))
    emit('saveStore')
}

async function onInputChange(type: inputTypes) {
    try {
        await formRef.value?.validateField(type);
    } catch (e) {
        emit('update', Object.assign(props.account, { isValid: false }))
        return;
    }

    if (!isFormValid.value) {
        emit('update', Object.assign(props.account, { isValid: false }))
        return;
    }
    
    if (props.isPasword) {
        if (props.account.login && props.account.password) {
            emit('update', Object.assign(props.account, { isValid: true }))
            emit('saveStore')
        }
    } else {
        if (props.account.login) {
            emit('update', Object.assign(props.account, { isValid: true }))
            emit('saveStore')
        }
    }
}
</script>

<template>
    <el-form
        ref="formRef"
        class="AccountRowForm"
        :span="24"
        :model="currentAccount"
        :rules="rules"
        inline
        status-icon
        @validate="onValidate"
    >
        <el-col :span="5">
            <el-form-item>
                <Tags
                    :tags="currentAccount.tags"
                    @changeTags="changeTags"
                />
            </el-form-item>
        </el-col>

        <el-col
            :span="5"
            class="col-select"
        >
            <el-form-item class="select">
                <el-select
                    v-model="currentAccount.type"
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
                    v-model="currentAccount.login"
                    placeholder="Логин"
                    @blur="onInputChange('login')"
                />
            </el-form-item>
        </el-col>

        <el-col :span="5">
            <el-form-item
                v-if="isPassword"
                prop="password"
            >
                <el-input
                    v-model="currentAccount.password"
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
            @click="$emit('removeAccount', currentAccount.id)"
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