<script setup>
// TODO : update README.md
// TODO : update navigation bar to role based (admin = "ASSOCIATES" "QUOTES"; associate = "[NAME]" "LOGOUT") 
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { user, logout } from '../authenticator' 

const router = useRouter()

function login() {
    router.push('/login')
}

function goToAssociatePage() {
    router.push('/associate')
}

async function handleLogout() {
    await logout()
    login()
}

</script>

<template>
    <nav class="nav-bar">
        <ul>
            <li><span class="nav-title">Plant Repair Services Portal</span></li>
            <template v-if="user" class="nav-right-align">
                <li class="nav-right-align"><button type="button" class="hollow-button" @click="goToAssociatePage">{{ user?.name }}</button></li>
                <li><button class="hollow-button" @click="handleLogout">Log out</button></li>
            </template>
            <li v-else class="nav-right-align"><button class="hollow-button" @click="login">Associate Log in</button></li>
        </ul>
    </nav>
</template>

<style scoped>

.nav-title {
    color: #fff;
    font-family: "Estedad", sans-serif;
    font-optical-sizing: auto;
    font-weight: 900;
    font-style: normal;
}

.nav-bar h4 {
    height: 1rem;
}

.nav-bar ul {
    background-color: #2fc769;
    padding: 0;
    margin: 0;
    top: 0;
    width: 100%;
    display: flex;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.nav-right-align {
    margin-left: auto;
}

.nav-bar ul li {
    display: block;
    color: black;
    padding: 14px 16px;
}
</style>