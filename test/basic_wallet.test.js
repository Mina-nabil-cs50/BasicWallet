const BasicWallet = artifacts.require("BasicWallet");

contract("BasicWallet", (accounts) => {
  const one = web3.utils.toWei("1", "ether");

  it("deposits and withdraws", async () => {
    const wallet = await BasicWallet.new();
    await wallet.deposit({ from: accounts[0], value: one });
    assert.equal((await wallet.getBalance({ from: accounts[0] })).toString(), one);
    await wallet.withdraw(one, { from: accounts[0] });
    assert.equal((await wallet.getBalance({ from: accounts[0] })).toString(), "0");
  });

  it("blocks withdrawing more than the balance", async () => {
    const wallet = await BasicWallet.new();
    try {
      await wallet.withdraw(one, { from: accounts[1] });
    } catch (error) {
      assert.include(error.message, "Not enough balance");
      return;
    }
    assert.fail("Withdraw should have failed");
  });
});