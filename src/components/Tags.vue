<script setup lang="ts">
import { ref, watch, type PropType } from 'vue';
import type { Account } from '../types/account';

const props = defineProps({
    account: {
        type: Object as PropType<Account>,
        require: true,
    }
});

const ERROR_TEXT = 'Ошибка при обновлении записи';

const localText = ref('');

watch(
    () => props.account,
    (account) => {
        const text = account?.tags.map(w => w?.text).join(';');

        if (text) {
            localText.value = text;
        }
    },
    { immediate: true }
)

const commit = (account?:Account) => {
    if (!account) {
        console.error(ERROR_TEXT);
        return;
    }

    account.tags = localText.value
        .split(';')
        .map(v => v.trim())
        .filter(Boolean)
        .map(text => ({ text }))
}
</script>

<template>
    <el-input
        v-model="localText"
        placeholder="Метка"
        @blur="commit(account)"
    />
</template>