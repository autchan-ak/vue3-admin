import { getPluginsList } from "./build/plugins";
import { include, exclude } from "./build/optimize";
import {
  type UserConfigExport,
  type ConfigEnv,
  loadEnv,
  type ProxyOptions
} from "vite";
import {
  root,
  alias,
  wrapperEnv,
  pathResolve,
  __APP_INFO__
} from "./build/utils";
// 解析代理配置函数
function createProxy(targets: string): Record<string, ProxyOptions> {
  const proxy: Record<string, ProxyOptions> = {};

  // 拆分逗号分隔的字符串
  const targetArray = targets.split(",");

  targetArray.forEach(target => {
    // 使用 " : " 分隔 path 和 url
    const [path, url] = target.split(" : ");
    if (path && url) {
      proxy[path.trim()] = {
        target: url.trim(),
        changeOrigin: true,
        rewrite: (p: string) => p.replace(new RegExp(`^${path.trim()}`), "")
      };
    }
  });
  return proxy;
}
export default ({ mode }: ConfigEnv): UserConfigExport => {
  const {
    VITE_CDN,
    VITE_PORT,
    VITE_COMPRESSION,
    VITE_PUBLIC_PATH,
    VITE_PROXY_TARGETS
  } = wrapperEnv(loadEnv(mode, root));
  return {
    base: VITE_PUBLIC_PATH,
    root,
    resolve: {
      alias
    },
    // 服务端渲染
    server: {
      // 端口号
      port: VITE_PORT,
      host: "0.0.0.0",
      // 本地跨域代理 https://cn.vitejs.dev/config/server-options.html#server-proxy
      proxy: createProxy(VITE_PROXY_TARGETS),
      // 预热文件以提前转换和缓存结果，降低启动期间的初始页面加载时长并防止转换瀑布
      warmup: {
        clientFiles: ["./index.html", "./src/{views,components}/*"]
      }
    },
    plugins: getPluginsList(VITE_CDN, VITE_COMPRESSION),
    // https://cn.vitejs.dev/config/dep-optimization-options.html#dep-optimization-options
    optimizeDeps: {
      include,
      exclude
    },
    build: {
      // https://cn.vitejs.dev/guide/build.html#browser-compatibility
      target: "es2015",
      sourcemap: false,
      // 消除打包大小超过500kb警告
      chunkSizeWarningLimit: 4000,
      rollupOptions: {
        input: {
          index: pathResolve("./index.html", import.meta.url)
        },
        // 静态资源分类打包
        output: {
          chunkFileNames: "static/js/[name]-[hash].js",
          entryFileNames: "static/js/[name]-[hash].js",
          assetFileNames: "static/[ext]/[name]-[hash].[ext]"
        }
      }
    },
    define: {
      __INTLIFY_PROD_DEVTOOLS__: false,
      __APP_INFO__: JSON.stringify(__APP_INFO__)
    }
  };
};
