<script setup>
// TODO : update README.md
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { user, logout } from '../authenticator' 

const router = useRouter()

function login() {
    router.push('/login')
}

async function handleLogout() {
    await logout()
    login()
}

</script>

<template>
    <nav class="nav-bar">
        <ul>
            <li><span class="">Plant Repair Services Portal</span></li>
            <template v-if="user">
                <li><span>{{ user?.name }}</span></li>
                <li class="nav-right-align"><button @click="handleLogout">Log out</button></li>
            </template>
            <li v-else class="nav-right-align"><button @click="login">Associate Log in</button></li>
        </ul>
    </nav>
</template>

<style scoped>


.nav-bar ul {
    background-color: #ff0000;
    padding: 0;
    margin: 0;
    top: 0;
    width: 100%;
    display: flex;

}

.nav-right-align li {
    float: right;

}

.nav-bar ul li {
    display: block;
    color: black;
    padding: 14px 16px;
}
</style>