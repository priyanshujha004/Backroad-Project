import React from 'react'
import { menu, socialIcons } from '../data'

const Footer = () => {
  return (
    <>
      <footer class="section footer">
        <ul class="footer-links">
          {menu.map((item) => (
            <li>
              <a href={item.link} class="footer-link">
                {item.tite}
              </a>
            </li>
          ))}
        </ul>
        <ul class="footer-icons">
          {socialIcons.map((item) => (
            <li>
            <a href={item.href} target="_blank" class="footer-icon">
              <i class={item.icon}></i></a>
            </li>
            ))
          }
      </ul>
      <p class="copyright">
        copyright &copy; 
        Backroads travel tours company
        <span id="date"></span> all rights reserved
      </p>
    </footer >
    </>
  )
}

export default Footer