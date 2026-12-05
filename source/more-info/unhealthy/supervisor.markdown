---
title: "Supervisor 无法更新"
description: "有关 Supervisor 更新失败导致系统被标记为不健康的更多信息。"
---

## 问题所在

这种情况可能发生在 Supervisor 启动期间出现网络问题时。

## 解决方法

如果有待处理的更新，请手动更新 Supervisor。可以在 {% my updates %} 面板中完成。

也可以通过 CLI 运行以下命令来完成：
```bash
ha supervisor update
```

如果这样不起作用，请检查日志。如果出现无法解析主机的错误（例如：lookup ghcr.io: no such host），则可能是您的网络设置有问题（例如：DNS 服务器无法访问）。
