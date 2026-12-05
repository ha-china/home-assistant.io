---
description: 如何在 Home Assistant 中集成 QNAP QSW 的说明。
ha_release: 2022.5
ha_domain: qnap_qsw
---

此{% term integration %}与 [QNAP QSW 管理型交换机](https://www.qnap.com/en/product/series/qsw-managed-switches)的本地 API 交互。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "设备 URL（通常为 http://IP）"
Username:
  description: "用户名（通常为 admin）"
Password:
  description: "密码"
{% endconfiguration_basic %}

## 二进制传感器

将创建以下*二进制传感器*：

| 二进制传感器         | 描述                               |
| :------------------ | :--------------------------------- |
| anomaly             | 设备异常。                         |

将为每个端口（或 LACP）创建以下*二进制传感器*：

| 二进制传感器         | 描述                               |
| :------------------ | :--------------------------------- |
| link                | 链路状态。                         |

## 按钮

将创建以下*按钮*：

| 按钮                | 描述                               |
| :------------------ | :--------------------------------- |
| reboot              | 重启设备。                         |

## 传感器

将创建以下*传感器*：

| 传感器              | 描述                               |
| :------------------ | :--------------------------------- |
| fan_1_speed         | 风扇 1 速度。                      |
| fan_2_speed         | 风扇 2 速度。                      |
| ports               | 已使用端口数。                     |
| rx                  | 总 RX 字节数。                     |
| rx_errors           | RX 错误总数。                      |
| rx_speed            | 总 RX 速度。                       |
| temperature         | 交换机温度。                       |
| tx                  | 总 TX 字节数。                     |
| tx_speed            | 总 TX 速度。                       |
| uptime              | 运行时间（秒）。                   |

将为每个端口（或 LACP）创建以下*传感器*：

| 传感器              | 描述                               |
| :------------------ | :--------------------------------- |
| link_speed          | 链路速度。                         |
| rx                  | RX 字节数。                        |
| rx_errors           | RX 错误数。                        |
| rx_speed            | RX 速度。                          |
| tx                  | TX 字节数。                        |
| tx_speed            | TX 速度。                          |

## 更新

| 更新                | 描述                               |
| :------------------ | :--------------------------------- |
| firmware_update     | 固件更新状态。                     |

## 已知限制

QNAP QSW 固件一次只允许一个已认证的会话。由于此集成会维持一个持久会话来轮询交换机，因此在该集成处于活动状态时，您无法登录交换机的 Web 管理控制台（QSS）。尝试这样做会导致“检测到重复登录”错误。

要访问交换机的 Web 控制台，请在 {% my integrations title="**Settings** > **Devices & services**" %} 下暂时禁用该集成，完成后重新启用即可。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
