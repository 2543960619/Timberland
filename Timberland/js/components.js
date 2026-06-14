/**
 * Shared UI Components
 * Generates the common header, navigation, and footer used across all pages.
 */
var SiteComponents = (function() {
    'use strict';

    // The home page links to "联系我们" (about) where inner pages link to
    // the wishlist/cart instead. Everything else in the header is identical.
    function renderHeader(variant) {
        var middleItem = variant === 'home'
            ? '<li><a href="about.html">联系我们</a></li>'
            : '<li><a href="xiaiqingdan.html">清单/</a><a href="gouwuche.html">购物车</a></li>';
        return '<div id="header">' +
            '<div id="small-menu">' +
                '<ul class="small-menu">' +
                    '<li><a href="Timberland.html">首页</a></li>' +
                    middleItem +
                    '<li><a href="zhuce.html">注册/</a><a href="login.html">登陆</a></li>' +
                '</ul>' +
            '</div>' +
        '</div>';
    }

    function renderNavigation() {
        return '<div id="primary-menu">' +
            '<div id="logo"><img src="image/logo.png"></div>' +
            '<div id="big-menu">' +
                '<ul>' +
                    '<li><a href="nanzhuang.html">男装</a>' +
                        '<ul>' +
                            '<li><a href="nanshifuzhuang.html">男士服装</a></li>' +
                            '<li><a href="">T恤衫</a></li>' +
                            '<li><a href="">卫衣</a></li>' +
                            '<li><a href="">POLO衫</a></li>' +
                            '<li><a href="">外套</a></li>' +
                            '<li><a href="">毛衣</a></li>' +
                            '<li><a href="">衬衫</a></li>' +
                            '<li><a href="">长裤/短裤</a></li>' +
                        '</ul>' +
                    '</li>' +
                    '<li><a href="nvzhuang.html">女装</a>' +
                        '<ul>' +
                            '<li><a href="">女士服装</a></li>' +
                            '<li><a href="">T恤衫</a></li>' +
                            '<li><a href="">卫衣</a></li>' +
                            '<li><a href="">连衣裙</a></li>' +
                            '<li><a href="">外套</a></li>' +
                            '<li><a href="">衬衫</a></li>' +
                            '<li><a href="">长裤/短裤</a></li>' +
                        '</ul>' +
                    '</li>' +
                    '<li><a href="">官方旗舰店</a></li>' +
                '</ul>' +
            '</div>' +
            '<div id="search"><input type="text" name="" placeholder="开始搜索" style="height: 30px;background-color:transparent;color: white;top: 5px;"></div>' +
        '</div>';
    }

    function renderFooter() {
        return '<div id="foot"><img src="image/logo2.png"></div>';
    }

    function insertHeader(targetId, variant) {
        var el = document.getElementById(targetId);
        if (el) {
            el.innerHTML = renderHeader(variant) + renderNavigation();
        }
    }

    function insertFooter(targetId) {
        var el = document.getElementById(targetId);
        if (el) {
            el.innerHTML = renderFooter();
        }
    }

    function init() {
        var header = document.getElementById('site-header');
        var variant = header ? header.getAttribute('data-variant') : null;
        insertHeader('site-header', variant);
        insertFooter('site-footer');
    }

    return {
        renderHeader: renderHeader,
        renderNavigation: renderNavigation,
        renderFooter: renderFooter,
        insertHeader: insertHeader,
        insertFooter: insertFooter,
        init: init
    };
})();

document.addEventListener('DOMContentLoaded', function() {
    SiteComponents.init();
});
