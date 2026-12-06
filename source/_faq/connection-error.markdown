---
title: "Connection error"
description: "A connection error in the logs almost always means a device, service, or network on your side is unreachable, not a bug in Home Assistant."
ha_category: Usage
---
日志中的连接错误通常表示您一侧的设备、服务或网络无法访问，并非 Home Assistant 的故障。例如：

```text
ConnectionRefusedError: [Errno 111] Connection refused
```

需要检查以下内容：

- {% term integration %} 所连接的设备或服务已开启，并且可以在您的网络中访问到。  
- 您的网络运行正常。路由器、DNS 或 DHCP 问题可能导致服务无法使用。  
- 对于云服务，请查看服务提供商的状态页面；互联网服务可能暂时中断。  

如果错误中提到了特定的集成组件，该组件的文档页面通常会提供更详细的故障排除建议。
