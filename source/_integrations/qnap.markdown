---
description: 有关如何在 Home Assistant 中集成 QNAP 传感器的说明。
ha_release: 0.38
ha_domain: qnap
---

**QNAP** {% term integration %} 允许从您的 [QNAP NAS](https://www.qnap.com/en-us/) 获取各种统计数据。

{% include integrations/config_flow.md %}

## 集成实体

QNAP 集成将添加以下传感器：
- 系统：状态、系统温度
- CPU：使用率、温度
- 内存：使用率、可用、已用、总量
- 卷：使用率、已用
- 文件夹：使用率、已用
- 硬盘：SMART 状态、使用率
- 网络：带宽、状态

### QNAP 设备支持

此集成适用于大多数（但并非全部）QNAP 设备。完整且最新的[兼容设备列表可在此处找到](https://github.com/colinodell/python-qnapstats#device-support)。

Home Assistant 使用的 QNAP 账户不支持双因素认证。如果该账户启用了双因素认证，集成将无法进行身份验证。

对于 QTS 5，Home Assistant 所使用的 QNAP 账户需要满足以下条件：
- 请确保您已登录设备的网页界面并完成所有协议、警告、向导或设置步骤，因为 QNAP API 可能会阻止请求，直到这些步骤完成为止。
- QNAP 账户必须拥有系统监控（System Monitoring）的访问权限。这可以通过管理员身份实现，或由管理员分配系统监控权限（在 QTS 中：ControlPanel > Privilege > Delegated Administration > System Monitoring）。
