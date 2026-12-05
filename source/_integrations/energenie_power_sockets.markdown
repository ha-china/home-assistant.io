---
description: 将 Energenie Power-Strip 开关集成到 Home Assistant 的说明。
ha_release: '2024.5'
ha_domain: energenie_power_sockets
---

**Energenie Power-Sockets** {% term integration %} 允许您将 [Energenie USB Power-Sockets](https://energenie.com/item.aspx?id=7556&lang=de) 添加到您的 Home Assistant 设置中。

{% include integrations/config_flow.md %}

## 故障排除

如果您运行的是 {% term "Home Assistant Container" %} 安装：根据您的系统配置，可能需要通过创建 udev 规则来授予 USB 设备明确的用户访问权限。

{% details "Creating an udev rule" %}

1. 通过调用 `lsusb` 查找 USB 设备的 *vendor_id* 和 *product_id*：

```bash
lsusb

#e.g.: Bus 001 Device 005: ID 04b4:fd15 Cypress Semiconductor Corp. Energenie EG-PMS2
```

2. 通过调用以下命令创建 udev 规则：

```bash
sudo echo 'SUBSYSTEM=="usb", ATTR{idVendor}=="04b4", ATTR{idProduct}=="fd15", MODE="0666"' > /lib/udev/rules.d/60-energenie-usb.rules
sudo udevadm control --reload-rules
sudo udevadm trigger
```

{% enddetails %}
