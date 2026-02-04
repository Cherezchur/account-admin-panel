<script setup lang="ts">
import { ref, watch, type PropType } from 'vue';
import type { Tag } from '../types/account';

const props = defineProps({
    tags: {
        type: Object as PropType<Tag[]>,
        require: true,
    }
});

const emits = defineEmits(['changeTags'])

const localText = ref('');

watch(
    () => props.tags,
    (tags) => {
        const text = tags?.map(w => w?.text).join(';');

        if (text) {
            localText.value = text;
        }
    },
    { immediate: true }
)

const changeTags = () => {
    console.log('changeTags with Tags:');
    
    const tags = localText.value
        .split(';')
        .map(v => v.trim())
        .filter(Boolean)
        .map(text => ({ text }))
    emits('changeTags', tags)
}
</script>

<template>
    <el-input
        v-model="localText"
        placeholder="Метка"
        @blur="changeTags"
    />
</template>