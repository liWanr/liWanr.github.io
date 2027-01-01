(function () {
    const init = () => {
        const $ = (s, c = document) => c.querySelector(s),
            box = $('[data-mdx-component="keysearch"]'),
            input = $('[data-mdx-component="keysearch-query"]');
        
        // 如果页面上没有这个搜索框，直接退出
        if (!input || !box) return;
        
        // 防止重复初始化
        if (box.dataset.initialized) return;
        box.dataset.initialized = "true";

        if (!$('#ks-style')) {
            document.head.insertAdjacentHTML('beforeend', `<style id="ks-style">.mdx-copy-target{transition:0.2s}:hover.mdx-copy-target{color:var(--md-accent-fg-color)!important;background:var(--md-accent-fg-color--transparent)!important}.mdx-search-results::-webkit-scrollbar{width:4px}.mdx-search-results::-webkit-scrollbar-thumb{background:var(--md-default-fg-color--lighter);border-radius:10px}:hover.mdx-search-results::-webkit-scrollbar-thumb{background:var(--md-accent-fg-color)}</style>`);
        }

        let res = box.querySelector('.mdx-search-results') || box.appendChild(Object.assign(document.createElement('div'), {
            className: 'mdx-search-results md-typeset',
            style: 'max-height:330px;overflow-y:auto;border-bottom:1px solid var(--md-default-fg-color--lightest);scroll-behavior:smooth'
        }));

        res.onclick = (e) => {
            const target = e.target.closest('.mdx-copy-target');
            if (target) {
                navigator.clipboard.writeText(target.dataset.clipboardText);
            }
        };

        let data = {};
        // 直接写死正确的路径
        const jsonUrl = 'https://hvstekmt1ltwdmwc.public.blob.vercel-storage.com/datas/keys.json'; 
        console.log("正在请求 JSON:", jsonUrl);

        fetch(jsonUrl)
            .then(r => {
                if (!r.ok) throw new Error(`HTTP ${r.status} - 找不到文件`);
                return r.json();
            })
            .then(d => {
                data = d;
                console.log("JSON 加载成功，数据条数:", Object.keys(data).length);
            })
            .catch(err => {
                console.error("加载 keys.json 失败:", err);
                res.innerHTML = `<div class="key-no-result" style="color: red;">数据加载失败: ${err.message}<br>请检查 ${jsonUrl} 是否存在。</div>`;
            });

        const render = (val) => {
            if (Object.keys(data).length === 0) {
                res.innerHTML = `<div class="key-loading">正在加载数据...</div>`;
                return;
            }

            const q = val.toLowerCase(), isSym = val.length === 1 && !/[a-z0-9]/i.test(val);
            const html = Object.entries(data).map(([k, c]) => {
                const l = k.toLowerCase(), id = c[0];
                let w = l === q ? 100 : (id.startsWith('num') && k.replace(/^num/i, '').toLowerCase() === q) ? 95 : l.includes(q) ? 50 : (!isSym && c.some(v => v.toLowerCase().includes(q))) ? 10 : -1;
                return { k, c, id, w };
            }).filter(i => i.w > 0).sort((a, b) => b.w - a.w).map(({ k, c, id }) => `
                <div class="key-item">
                    <div class="key-item-left">
                        <span class="keys"><kbd class="key-${id}">${k}</kbd></span>
                    </div>
                    <div class="key-item-right">
                        ${c.map(v => `<code class="mdx-copy-target" data-clipboard-text="++${v}++">++${v}++</code>`).join('')}
                    </div>
                </div>`).join('');
            
            res.innerHTML = html || `<div class="key-no-result">未找到与 "${val}" 相关的按键</div>`;
            res.scrollTop = 0;
        };

        input.oninput = () => { 
            const v = input.value.trim(); 
            v ? render(v) : res.innerHTML = ''; 
        };
    };

    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();