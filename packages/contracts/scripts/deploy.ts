import hardhat from "hardhat";

const { ethers } = hardhat;

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying with:", deployer.address);
  const factory = await ethers.getContractFactory("CipherFlowTreasury");
  const contract = await factory.deploy();

  await contract.waitForDeployment();
  const address = await contract.getAddress();

  console.log("CipherFlowTreasury deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
