import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Building2, Users, HardHat, ClipboardList, CalendarCheck, Trophy, BarChart3 } from 'lucide-react';
import { useSistema } from '@/context/SistemaContext';
import { ObrasTab } from '@/components/tabs/ObrasTab';
import { UsuariosTab } from '@/components/tabs/UsuariosTab';
import { ColaboradoresTab } from '@/components/tabs/ColaboradoresTab';
import { AtividadesPadraoTab } from '@/components/tabs/AtividadesPadraoTab';
import { AtividadesObraTab } from '@/components/tabs/AtividadesObraTab';
import { ClassificacaoTab } from '@/components/tabs/ClassificacaoTab';
import { AnalisesTab } from '@/components/tabs/AnalisesTab';
import './App.css';

function App() {
  const { state, dispatch } = useSistema();
  const [abaAtiva, setAbaAtiva] = useState('atividades-obra');

  const handleMudarObra = (obraId: string) => {
    const obra = state.obras.find(o => o.id === obraId);
    if (obra) {
      dispatch({ type: 'SET_OBRA_SELECIONADA', payload: obra });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-lg">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Gestão de Atividades</h1>
                <p className="text-xs text-slate-500">Sistema de Gestão de Obras</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Seletor de Obra */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 hidden sm:inline">Obra:</span>
                <Select
                  value={state.obraSelecionada?.id || ''}
                  onValueChange={handleMudarObra}
                >
                  <SelectTrigger className="w-[200px] bg-amber-50 border-amber-200 text-amber-900">
                    <Building2 className="h-4 w-4 mr-2 text-amber-600" />
                    <SelectValue placeholder="Selecione uma obra" />
                  </SelectTrigger>
                  <SelectContent>
                    {state.obras.map((obra) => (
                      <SelectItem key={obra.id} value={obra.id}>
                        {obra.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="h-8 w-px bg-slate-200 hidden sm:block" />

              {/* Usuário Logado */}
              {state.usuarioLogado && (
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">{state.usuarioLogado.nome}</span>
                  <Badge variant="secondary" className="text-xs">
                    {state.usuarioLogado.tipo === 'administrador' ? 'Admin' : 'Engenheiro'}
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={abaAtiva} onValueChange={setAbaAtiva} className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-2">
              <TabsList className="w-full flex flex-wrap sm:grid sm:grid-cols-7 gap-1 bg-slate-100 p-1 h-auto">
                <TabsTrigger value="obras" className="flex-1 sm:flex-none flex flex-col items-center justify-center gap-1 py-2 px-1 sm:px-2 text-xs min-w-[60px] sm:min-w-0">
                  <Building2 className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">Obras</span>
                </TabsTrigger>
                <TabsTrigger value="usuarios" className="flex-1 sm:flex-none flex flex-col items-center justify-center gap-1 py-2 px-1 sm:px-2 text-xs min-w-[60px] sm:min-w-0">
                  <Users className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">Usuários</span>
                </TabsTrigger>
                <TabsTrigger value="colaboradores" className="flex-1 sm:flex-none flex flex-col items-center justify-center gap-1 py-2 px-1 sm:px-2 text-xs min-w-[60px] sm:min-w-0">
                  <HardHat className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">Colab.</span>
                </TabsTrigger>
                <TabsTrigger value="atividades-padrao" className="flex-1 sm:flex-none flex flex-col items-center justify-center gap-1 py-2 px-1 sm:px-2 text-xs min-w-[60px] sm:min-w-0">
                  <ClipboardList className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">Padrão</span>
                </TabsTrigger>
                <TabsTrigger value="atividades-obra" className="flex-1 sm:flex-none flex flex-col items-center justify-center gap-1 py-2 px-1 sm:px-2 text-xs min-w-[60px] sm:min-w-0">
                  <CalendarCheck className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">Gestão</span>
                </TabsTrigger>
                <TabsTrigger value="classificacao" className="flex-1 sm:flex-none flex flex-col items-center justify-center gap-1 py-2 px-1 sm:px-2 text-xs min-w-[60px] sm:min-w-0">
                  <Trophy className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">Ranking</span>
                </TabsTrigger>
                <TabsTrigger value="analises" className="flex-1 sm:flex-none flex flex-col items-center justify-center gap-1 py-2 px-1 sm:px-2 text-xs min-w-[60px] sm:min-w-0">
                  <BarChart3 className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">Análises</span>
                </TabsTrigger>
              </TabsList>
            </CardContent>
          </Card>

          <TabsContent value="obras" className="mt-0">
            <ObrasTab />
          </TabsContent>

          <TabsContent value="usuarios" className="mt-0">
            <UsuariosTab />
          </TabsContent>

          <TabsContent value="colaboradores" className="mt-0">
            <ColaboradoresTab />
          </TabsContent>

          <TabsContent value="atividades-padrao" className="mt-0">
            <AtividadesPadraoTab />
          </TabsContent>

          <TabsContent value="atividades-obra" className="mt-0">
            <AtividadesObraTab />
          </TabsContent>

          <TabsContent value="classificacao" className="mt-0">
            <ClassificacaoTab />
          </TabsContent>

          <TabsContent value="analises" className="mt-0">
            <AnalisesTab />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <p>CanteiroPro - Sistema de Gestão de Obras</p>
            <p>v1.0.0</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
