- title: Unraid
  content: |
    1. 下载上方的 **.qcow2** 镜像并解压。（在 Windows 中使用 **Extract all**）
    2. 将镜像存储到服务器上的 **isos** 共享中。
    3. 确保在 **Settings** > **VM manager** 下，**Enable VMs** 已启用。
    4. 创建一个新的虚拟机：**VMS** > **Add VM**。
    5. 选择类型 **Linux**，并为虚拟机命名和添加描述。
    6. 选择要让虚拟机使用的 CPU 核心，并为其分配一些内存。
    7. 在 **Primary vDisk Location** 下，选择 **Manual**，然后选择 qcow2 镜像。
    8. 在 **VM Console Keyboard** 下选择你的键盘语言。
    9. 在 **Network Source** 下选择 **br0**。
    10. 在 **Network model** 下选择 **virtio**。
    11. 选择任何你想要直通给 Home Assistant 的 USB 设备，例如 Zigbee 或 Z-Wave 控制器。
    12. 取消勾选 **Start VM after creation**。
    13. 选择 **Create**。
    14. 选择你的新虚拟机的名称，并选择磁盘的容量数值。在这里，你可以根据需要扩展磁盘大小。默认值为 32&nbsp;GB。
    15. 选择你的新虚拟机的图标，然后选择 **start with console (VNC)**。
