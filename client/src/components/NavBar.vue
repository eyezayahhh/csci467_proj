<script setup>
import { useRouter } from 'vue-router'
import { user, logout, isAdmin, isHQ } from '../authenticator' 

const router = useRouter()

// go to login page (check for session)
function login() { router.push('/login') }

// go to associate page (return to login if session not restored)
function goToAssociatePage() { router.push('/associate') }

// logout, then return to login page
async function handleLogout() { await logout(); login() }

</script>

<template>
    <nav class="nav-bar">
        <ul>
            <li><span class="nav-title">Plant Repair Services Portal</span></li>
            <template v-if="user" class="nav-right-align">
                <li class="nav-right-align"><button type="button" class="hollow-button" @click="goToAssociatePage">{{ user?.name }}</button></li>
                <li><button class="hollow-button" @click="handleLogout">Log out</button></li>
            </template>
            <template v-else-if="isAdmin">
                <li><button class="hollow-button" @click="() => { router.push('/login') }">Associate Log in</button></li>
                <li class="nav-right-align">
                    <button class="hollow-button" @click="() => { router.push('/admin/quotes')}">Quotes</button>
                    <button class="hollow-button" @click="() => { router.push('/admin')}">Our Sales Associates</button>
                </li> 
            </template>
            <template v-else-if="isHQ">
                <li><button class="hollow-button" @click="() => { router.push('/login') }">Associate Log in</button></li>
                <li class="nav-right-align">
                    <button class="hollow-button" @click="() => { router.push('/hq/quotes')}">Sanction Quotes</button>
                    <button class="hollow-button" @click="() => { router.push('/hq/orders')}">Process Orders</button>
                </li> 
            </template>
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

.nav-bar ul li button {
    margin-right: 16px;
}
</style>