<script setup lang="ts">
// store
import { useAccountStore } from '../stores/account';
// components
import AccountRowForm from './AccountRowForm.vue';

const store = useAccountStore();
</script>

<template>
    <el-container class="container">
        <el-header class="header">
            <h2>Учетные записи</h2>

            <el-button
                type="primary"
                class="button"
                @click="store.addEmptyAccount"
            >
                +
            </el-button>
        </el-header>

        <el-row class="table-header">
            <el-col :span="5">Метка</el-col>
            <el-col :span="5">Тип записи</el-col>
            <el-col :span="5">Логин</el-col>
            <el-col :span="5">Пароль</el-col>
        </el-row>

        <AccountRowForm
            v-for="account in store.accounts"
            :key="account.id"
            :is-pasword="account.password !== null"
            :account="account"
            @update="store.updateAccount"
            @saveStore="store.saveToStorage"
            @removeAccount="store.removeAccount"
        />
    </el-container>
</template>

<style scoped>
.container {
    padding: 2rem;
    text-align: start;
}
.header {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0;
}
.table-header {
    margin-bottom: 1.2rem;
    color: #808080;
}
.button {
    color: #808080;
    font-size: 1.2rem;
    background-color: transparent;
    border: 1px solid #808080;
}
.el-table .cell {
    padding: 0;
}
</style>
