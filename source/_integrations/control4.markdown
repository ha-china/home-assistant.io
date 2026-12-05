---
description: 将 Control4 系统添加到 Home Assistant 的说明。
ha_release: '0.114'
ha_domain: control4
---

**Control4** {% term integration %} 允许您通过本地 Control4 系统控制和监控灯光、Room Media、窗帘和温控设备。您的 Control4 控制器必须运行 OS 3.0+。

## 前提条件

在设置之前，您应在路由器上为 Control4 控制器分配静态 IP 地址/DHCP 保留。Home Assistant 必须能够通过本地网络与控制器通信；不支持 4Sight 远程访问。

此集成所需的用户名和密码与您登录 Control4 移动应用和客户门户 [https://customer.control4.com/](https://customer.control4.com/) 所用的凭据相同。

{% include integrations/config_flow.md %}
