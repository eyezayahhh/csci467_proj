<script setup>
const props = defineProps({ open: Boolean, title: String })
const emit = defineEmits(['close'])

function closeOverlay() { emit('close') }
</script>

<template>
    <Teleport to="body">
        <div v-if="open" class="overlay-backdrop" @click.self="closeOverlay">
            <div class="overlay-card" role="dialog" aria-modal="true" :aria-label="title">
                <header class="overlay-header">
                    <slot name="header">
                        <h3>{{ title }}</h3>
                    </slot>
                    <button type="button" class="overlay-close" aria-label="Close" @click="closeOverlay">
                        &times;
                    </button>
                </header>
                <hr />
                <div class="overlay-body">
                    <slot />
                </div>
            </div>
        </div>
    </Teleport>
</template>

<style scoped>
.overlay-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.overlay-card {
    background: #fafafa;
    color: #222;
    padding: 1.5rem;
    border-radius: 8px;
    width: 100%;
    max-width: 600px;
    max-height: 85vh;
    overflow-y: auto;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);

}

.overlay-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-height: 5vh;
}

.overlay-close {
    min-width: 0;
    height: 2rem;
    width: 2rem;
    padding: 0;
    background: none;
    border-radius: 50%;
    border: none;
    font-size: 1.4rem;
    cursor: pointer;
    color: inherit;
}

.overlay-close:hover {
    background-color: #ddd;
    color: #222;
}
</style>