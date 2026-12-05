---
description: 集成 Refoss 设备
ha_release: 2024.1
ha_domain: refoss
---

将 Refoss 设备集成到 Home Assistant 中。

## 前提条件

- 设备需要先连接到本地网络。
- 设备和 Home Assistant 必须连接到同一网络。
- 该集成将占用端口：9989。    
{% include integrations/config_flow.md %}

### 支持的设备型号

| 型号                                | 版本               |             
|-------------------------------------|--------------------|
| `Refoss Smart Wi-Fi Switch, R10`    | `all`              |
| `Refoss Smart Wi-Fi Switch, R20`    | `all`              |
| `Refoss Smart Energy Monitor, EM06` | `v2.3.8 and above` |
| `Refoss Smart Energy Monitor, EM16` | `v3.1.7 and above` |
 
### 发现设备

集成 Refoss 后，它将开始套接字广播，Home Assistant 会自动发现当前局域网下的 Refoss 设备。
  
## 实体命名

该集成使用以下策略为其实体命名：

- 实体名称将由 `Device Name` 和 `Channel Number` 生成。

单通道设备。

示例：

| 设备名称    | 通道编号      | 实体名称    |              
| ----------- | -----------|------------|
| `r10`       | `0`           | r10        |

多通道设备。
  
示例：

| 设备名称    | 通道编号        | 实体名称  |              
| ----------- |----------------|----------|
| `r10`       | `0`            | r10      |
| `r10`       | `1`            | r10-1    |

## 重置设备

长按设备上的按钮即可重置设备。

## 故障排除

### 网络上未发现设备

如果 Refoss 设备未被 Home Assistant 自动发现，请按照以下步骤操作：
1. 确认您的 Refoss 设备和 Home Assistant 处于同一网络
2. 为该集成启用调试日志：
   ```yaml
   logger:
     logs:
       homeassistant.components.refoss: debug
   ```
3. 重启 Home Assistant 并再次尝试添加该集成
4. 检查日志中是否包含 "Discovered devices" 的消息
5. 如果仍未发现设备，请检查：
   - 网络连接
   - 设备固件版本是否与上面列出的受支持版本一致
