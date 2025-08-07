                  {/* Exchange Rate and Fees (if applicable) */}
                  {(selectedTransaction.exchangeRate || selectedTransaction.fees > 0 || selectedTransaction.cryptoAmount) && (
                    <div className={`p-4 rounded-xl border transition-all ${
                      isDarkMode 
                        ? 'bg-zinc-800/30 border-zinc-700/30' 
                        : 'bg-white/50 border-gray-200/30'
                    }`}>
                      <div className={`text-sm font-medium mb-3 transition-colors ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        Detalhes da Conversão
                      </div>
                      <div className="space-y-2 text-sm">
                        {selectedTransaction.exchangeRate && (
                          <div className="flex justify-between">
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              Taxa de Câmbio
                            </span>
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              {selectedTransaction.exchangeRate}
                            </span>
                          </div>
                        )}
                        {selectedTransaction.cryptoAmount && (
                          <div className="flex justify-between">
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              Valor Original
                            </span>
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              {selectedTransaction.cryptoAmount}
                            </span>
                          </div>
                        )}
                        {selectedTransaction.fees > 0 && (
                          <div className="flex justify-between">
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              Taxa de Serviço
                            </span>
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              ${selectedTransaction.fees.toFixed(2)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    onClick={() => {
                      console.log("Refunding transaction:", selectedTransaction.transactionId);
                      setShowTransactionModal(false);
                    }}
                    variant="outline"
                    className={`transition-all duration-300 ${
                      isDarkMode 
                        ? 'border-red-600/50 text-red-400 hover:bg-red-900/20 hover:border-red-500' 
                        : 'border-red-500/50 text-red-600 hover:bg-red-50 hover:border-red-400'
                    }`}
                    disabled={selectedTransaction.type === "Depósito"}
                  >
                    Contestar
                  </Button>
                  <Button 
                    onClick={() => setShowTransactionModal(false)}
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-medium transition-all duration-300"
                  >
                    Fechar
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Purchase History Page */}
      {showPurchaseHistory && (
        <div className="fixed inset-0 z-50 bg-black">
          <PurchaseHistory onBack={() => setShowPurchaseHistory(false)} />
        </div>
      )}

    </div>
  );
}
