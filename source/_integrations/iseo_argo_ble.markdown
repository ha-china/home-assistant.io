---
description: 有关如何通过蓝牙将 ISEO Argo 智能门锁集成到 Home Assistant 的说明。
ha_release: 2026.9
ha_domain: iseo_argo_ble
---

**ISEO Argo BLE** {% term integration %} 通过低功耗蓝牙（Bluetooth Low Energy）将 Home Assistant 连接到 [ISEO](https://www.iseo.com) Argo 智能门锁。ISEO 是一家意大利安防制造商，专注于高安全锁芯和电子门禁控制，广泛应用于意大利和瑞士的住宅及商业建筑。

Home Assistant 会将自身注册为 Argo 网关，从而获得与官方 Argo 应用相同的权限：解锁门锁并接收实时访问日志条目。

所有通信均通过蓝牙直接进行，无需依赖云端或网桥硬件。

## 前提条件

- 一个 Home Assistant 可访问的蓝牙适配器（内置的，或通过 [ESPHome 蓝牙代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)）。
- 一把 ISEO Argo 智能门锁，例如 x1R Smart 或 AGB Smart。
- 随门锁提供的实体主卡（Master Card）。在设置过程中需要使用它来授权 Home Assistant。
- 在每个设置步骤中，所有手机上的官方 **Argo** 应用都必须关闭，因为门锁一次只接受一个蓝牙连接。

{% include integrations/config_flow.md %}

### 将您的 ISEO 门锁添加到 Home Assistant

1. 当您将该集成添加到 Home Assistant 后，Home Assistant 会扫描附近的 ISEO 门锁并将其显示在列表中。
2. 在 Home Assistant 中，前往 {% my integrations title="**Settings** > **Devices & services**" %}。
3. 从列表中选择您要设置的门锁。
4. 选择 **Submit**，并在 30 秒内将主卡贴近门锁进行扫描，以授权 Home Assistant。
   - **结果**：成功读取卡片后，门锁的 LED 指示灯将闪烁绿色。

## 支持的功能

- **锁（Lock）**：控制门锁（仅支持解锁）。反映当前的锁定/解锁状态。

## 已知限制

- 门锁一次仅支持 _一个活动的蓝牙连接_。在解锁或设置期间，请关闭所有手机上的 Argo 应用。
- ISEO X1R 是一种瞬时执行器：每次解锁后会自动重新上锁。因此不支持 `lock` 动作。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
