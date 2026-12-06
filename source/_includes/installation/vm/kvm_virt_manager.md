- title: KVM (virt-manager)
  content: |
    1. 在 `virt-manager` 中创建一个新的虚拟机。
    2. 选择**导入现有磁盘映像**，并提供上述 QCOW2 映像的路径。
    3. 操作系统选择 **Generic Default**。
    4. 勾选**安装前自定义配置**复选框。
    5. 在**网络选择**下，选择您的网桥。
    6. 在自定义设置中选择**概览** > **固件** > **UEFI x86_64: ...**。请确保选择非安全启动版本的 OVMF（不包含诸如 `secure` 或 `secboot` 之类的字样），例如 `/usr/share/edk2/ovmf/OVMF_CODE.fd`。
    7. 选择**添加硬件**（左下角），然后选择**通道**。
    8. 选择设备类型：**unix**。
    9. 选择名称：**org.qemu.guest_agent.0**。
    10. 最后，选择**开始安装**（左上角）。
