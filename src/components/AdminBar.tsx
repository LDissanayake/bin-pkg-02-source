import React from 'react'
import logoLight from '../img/logo-light.png';
import { CardStackIcon, EnvelopeClosedIcon, MixIcon, PaperPlaneIcon, PersonIcon, ShadowInnerIcon } from '@radix-ui/react-icons';

import styles from './css/AdminBar.module.css';

function AdminBar() {
    return (
        <div className={styles.bar}>
            <div className={styles.logoWrap}>
                {/* <img src={logoLight} alt="logo" /> */}
                <span>addifect</span>
            </div>
            <div className={styles.navWrap}>
                <a href="/__addifect/studio/"><CardStackIcon />Studio</a>
                {/* <a href="/wp-admin/admin.php?page=addifect-addons"><MixIcon />Add-Ons</a> */}
                {/* <a href="/wp-admin/admin.php?page=addifect-account"><PersonIcon />Account</a> */}
                {/* <a href="/wp-admin/admin.php?page=addifect-contat"><EnvelopeClosedIcon />Contact Us</a> */}
            </div>
        </div>
    )
}

export default AdminBar
