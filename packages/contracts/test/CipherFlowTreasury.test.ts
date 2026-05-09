import { expect } from "chai";
import { ethers } from "hardhat";

describe("CipherFlowTreasury", () => {
  it("deploys successfully", async () => {
    const factory = await ethers.getContractFactory("CipherFlowTreasury");
    const contract = await factory.deploy();
    await contract.waitForDeployment();

    const address = await contract.getAddress();
    expect(address).to.properAddress;
  });

  it.skip("stores encrypted values", async () => {
    // Placeholder: Requires FHEVM test helpers to build encrypted inputs.
    // Add the Zama FHEVM Hardhat plugin or test utilities before enabling.
  });
});
